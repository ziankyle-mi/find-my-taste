const drinks = [
  ['Iced matcha latte', 'Matcha', 180, 'Ceremonial matcha, milk and ice'],
  ['Strawberry matcha', 'Matcha', 210, 'Crushed strawberries, milk and matcha'],
  ['Cloud matcha', 'Matcha', 220, 'Matcha latte with salted vanilla cream'],
  ['Iced americano', 'Coffee', 130, 'Double espresso, filtered water and ice', false],
  ['Brown sugar latte', 'Coffee', 175, 'Espresso, milk and dark brown sugar'],
  ['Dirty matcha', 'Coffee', 215, 'A shot of espresso over an iced matcha latte']
]
const $ = selector => document.querySelector(selector)
const modal = $('dialog')
const panel = $('#panel')
const bag = new Map()

for (let i=-11; i<=11; i++) {
  const tine = document.createElementNS('http://www.w3.org/2000/svg','path')
  tine.setAttribute('d',`M${150+i*1.6} 96 C${150+i*1.6} 130 ${150+i*6} 127 ${150+i*6} 207`)
  $('#tines').append(tine)
}

function menu(filter) {
  $('#drinks').innerHTML = drinks.map(([name,type,price,detail],id) => {
    if (filter !== 'All' && filter !== type && !(filter==='Matcha' && name==='Dirty matcha')) return ''
    return `<button class="drink" data-drink="${id}"><span><b>${name}</b><em>${detail}</em></span><span class="price">₱${price}</span><span class="plus">＋</span></button>`
  }).join('')
}
document.querySelectorAll('.filters button').forEach(button => {
  button.onclick = () => {
    $('.filters [aria-pressed=true]').setAttribute('aria-pressed','false')
    button.setAttribute('aria-pressed','true')
    menu(button.textContent)
  }
})
menu('All')

function show(title,content) {
  $('#heading').textContent = title
  panel.innerHTML = content
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
  $('#close').focus()
}
$('#close').onclick = () => modal.close()
$('#bag').onclick = viewBag
$('main').onclick = event => {
  const trigger = event.target.closest('[data-drink]')
  if (trigger) customize(Number(trigger.dataset.drink))
}
function counter(qty,name) {
  return `<div class="quantity"><button aria-label="Decrease ${name}">−</button><output>${qty}</output><button aria-label="Increase ${name}">+</button></div>`
}
function customize(id) {
  const [name,,price,detail,milk=true] = drinks[id]
  let qty=1
  show(name,`<p>${detail}</p>
    ${milk ? '<fieldset><legend>Milk</legend><label><input type="radio" name="milk" checked value="Whole milk">Whole milk</label><label><input type="radio" name="milk" value="Oat milk">Oat milk (+₱30)</label></fieldset>' : ''}
    <fieldset><legend>Ice</legend><label><input type="radio" name="ice" value="Regular ice" checked>Regular ice</label><label><input type="radio" name="ice" value="Light ice">Light ice</label></fieldset>
    <div class="bar">Quantity ${counter(qty,name)}</div>
    <button class="action">Add to bag <strong></strong></button>`)
  const unit = () => price + ($('[name=milk]:checked')?.value==='Oat milk'?30:0)
  function update(){
    $('output').textContent=qty
    $('.quantity button').disabled=qty===1
    $('#panel strong').textContent='₱'+unit()*qty
  }
  panel.onchange=update
  $('.quantity button').onclick=()=>{qty--;update()}
  $('.quantity button:last-child').onclick=()=>{qty++;update()}
  $('#panel .action').onclick=()=>{
    const choices=[$('[name=milk]:checked')?.value,$('[name=ice]:checked').value].filter(Boolean).join(' · ')
    const key=id+choices
    bag.set(key,{name,choices,price:unit(),qty:qty+(bag.get(key)?.qty||0)})
    viewBag()
  }
  update()
}
function viewBag(){
  panel.onchange=null
  const lines=[...bag.values()]
  $('#count').textContent=lines.reduce((sum,line)=>sum+line.qty,0)
  if (!lines.length) {
    show('Your bag','<p>Your bag is empty.</p><a class="action" href="#menu">Explore menu ↓</a>')
    $('#panel a').onclick=()=>modal.close()
    return
  }
  const total=lines.reduce((sum,line)=>sum+line.price*line.qty,0)
  show('Your bag',lines.map(line=>`<div class="line"><div class="item">${line.name}</div>${line.choices}
    <div class="bar">${counter(line.qty,line.name)} ₱${line.qty*line.price}</div></div>`).join('')+
    `<div class="bar"><b>Total</b><b>₱${total}</b></div><button class="action">Finish demo order →</button>
    <p class="note">Sample pickup only. No order or payment will be sent.</p><button class="bar" id="more">Keep browsing</button>`)
  const keys=[...bag.keys()]
  panel.querySelectorAll('.quantity button').forEach((button,i)=>{
    const index=Math.floor(i/2)
    const line=lines[index]
    if(line.qty===1 && i%2===0)button.setAttribute('aria-label','Remove '+line.name)
    button.onclick=()=>{
      line.qty+=i%2?1:-1
      if(!line.qty)bag.delete(keys[index])
      viewBag()
      panel.querySelectorAll('.quantity button')[i]?.focus()
    }
  })
  $('#more').onclick=()=>modal.close()
  $('#panel .action').onclick=()=>{
    bag.clear()
    $('#count').textContent='0'
    show('Demo complete',`<p>Sample total ₱${total}. No payment taken or order sent.</p><button class="action">Done</button>`)
    $('#panel button').onclick=()=>modal.close()
  }
}
