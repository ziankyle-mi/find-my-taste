const trees = [
  {id:'pine', name:'Black Pine', age:22, cm:42},
  {id:'elm', name:'Chinese Elm', age:16, cm:31},
  {id:'juniper', name:'Shimpaku Juniper', age:28, cm:36},
  {id:'maple', name:'Japanese Maple', age:19, cm:34},
  {id:'cascade', name:'Cascade Pine', age:32, cm:44}
]
const el = id => document.getElementById(id)
const sheet = el('sheet')
const list = el('list')
const saved = new Set()
const storageKey = 'niwa.saved'
try {
  const ids = JSON.parse(localStorage.getItem(storageKey))
  for (const tree of trees) if (Array.isArray(ids) && ids.includes(tree.id)) saved.add(tree.id)
} catch { /* Bookmarks stay in memory when local storage is disabled. */ }
let current = 2
const pad = n => String(n).padStart(2, '0')
const size = tree => tree.age + ' years old　/　' + tree.cm + ' cm'

function choose(i) {
  current = (i + trees.length) % trees.length
  const tree = trees[current]
  el('name').textContent = tree.name.replace(' ','\n')
  el('size').textContent = size(tree)
  el('number').textContent = pad(current+1) + ' / ' + pad(trees.length)
  Array.from(el('row').children).forEach((btn,n) => btn.setAttribute('aria-current',n === current))
  const photo = el('tree')
  photo.alt = tree.name
  photo.src = tree.id + '.webp'
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    photo.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:230,easing:'ease-out'})
  }
  syncSaved()
}

function treeButton(tree,i,showName) {
  const button = document.createElement('button')
  const img = new Image()
  img.alt = ''
  img.src = tree.id + '.webp'
  button.setAttribute('aria-label',tree.name)
  button.append(img)
  if (showName) {
    button.className = 'option'
    button.append(tree.name)
    const detail = document.createElement('small')
    detail.textContent = size(tree)
    button.append(detail)
  }
  button.onclick = () => { if (sheet.open) sheet.close(); choose(i) }
  return button
}

function syncSaved() {
  const active = saved.has(trees[current].id)
  el('saved').querySelector('span').textContent = 'Saved (' + saved.size + ')'
  el('save').setAttribute('aria-pressed', active)
  el('save').querySelector('span').textContent = active ? 'Saved' : 'Save tree'
}

el('save').onclick = () => {
  const {id} = trees[current]
  if (saved.has(id)) saved.delete(id)
  else saved.add(id)
  try { localStorage.setItem(storageKey, JSON.stringify([...saved])) } catch { /* Session only. */ }
  syncSaved()
}
el('saved').onclick = () => {
  el('heading').textContent = 'Saved trees'
  list.replaceChildren()
  trees.forEach((tree,i) => {
    if (saved.has(tree.id)) list.append(treeButton(tree,i,true))
  })
  if (!saved.size) {
    const empty = document.createElement('p')
    empty.textContent = 'Choose “Save tree” to keep a bonsai here.'
    list.append(empty)
  }
  sheet.showModal()
}

el('compare').onclick = () => {
  el('heading').textContent = 'Compare trees'
  list.replaceChildren()
  const other = trees.findIndex((tree,i) => i !== current && saved.has(tree.id))
  const pair = [current, other === -1 ? (current+1) % trees.length : other]
  const selectors = pair.map((index,side) => {
    const panel = document.createElement('article')
    const select = document.createElement('select')
    select.setAttribute('aria-label', side ? 'Right tree' : 'Left tree')
    trees.forEach((tree,i) => select.add(new Option(tree.name,i)))
    select.selectedIndex = index
    const photo = new Image()
    const info = document.createElement('p')
    const open = document.createElement('button')
    open.textContent = 'View tree'
    open.onclick = () => {sheet.close(); choose(select.selectedIndex)}
    function update() {
      const tree = trees[select.selectedIndex]
      photo.src = tree.id + '.webp'
      photo.alt = tree.name
      info.textContent = size(tree)
    }
    select.onchange = () => { update(); excludeOther() }
    update()
    panel.append(select, photo, info, open)
    list.append(panel)
    return select
  })
  function excludeOther() {
    selectors.forEach((select,side) => {
      for (const opt of select.options) opt.disabled = opt.index === selectors[1-side].selectedIndex
    })
  }
  excludeOther()
  sheet.showModal()
}
el('close').onclick = () => sheet.close()
el('next').onclick = () => choose(current + 1)
el('previous').onclick = () => choose(current - 1)
document.addEventListener('keydown',e => {
  if (sheet.open || e.ctrlKey || e.metaKey || e.altKey) return
  if (e.key === 'ArrowLeft') choose(current - 1)
  if (e.key === 'ArrowRight') choose(current + 1)
})
let down
el('tree').onpointerdown = e => {
  if (!e.isPrimary) return
  down = e.clientX
  e.currentTarget.setPointerCapture(e.pointerId)
}
el('tree').onpointerup = e => {
  if (e.isPrimary && Math.abs(e.clientX - down) > 42) choose(current - Math.sign(e.clientX - down))
  down = undefined
}
el('tree').onpointercancel = () => { down=undefined }
trees.forEach((tree,i) => el('row').append(treeButton(tree,i,false)))
choose(current)
