const get = id => document.getElementById(id)
const recipe = document.querySelector('dialog')
const steps = [...recipe.querySelectorAll('li')]
const portions = [
  [100,'g spaghetti'],[20,'g butter'],[25,'g pecorino'],[.5,'lemon'],[4,'basil leaves']
]
let servings = 2
let step = -1
function scale(delta){
  servings = Math.min(8,Math.max(1,servings+delta))
  get('count').value = servings
  get('minus').disabled = servings===1
  get('plus').disabled = servings===8
  get('portion').textContent = 'Ingredients for '+servings
  const lines = portions.map(([amount,unit]) => {
    const n = amount*servings
    return n+' '+unit+(unit==='lemon' && n>1 ? 's' : '')
  })
  lines.push('Salt and black pepper')
  get('ingredients').replaceChildren()
  for(const text of lines){
    const row = document.createElement('li')
    const label = document.createElement('label')
    const check = document.createElement('input')
    check.type = 'checkbox'
    label.append(check,text)
    row.append(label)
    get('ingredients').append(row)
  }
}
function showStep(n){
  step=n
  steps.forEach((item,i) => {
    item.hidden = n>=0 && n!==i
    item.value = i+1
  })
  get('cook').textContent = n<0 ? 'Start cooking →' : n===steps.length-1 ? 'Finish' : 'Next step →'
}
get('plus').onclick = () => scale(1)
get('minus').onclick = () => scale(-1)
get('open').onclick = () => recipe.showModal()
get('close').onclick = () => recipe.close()
get('cook').onclick = () => {
  if(step===steps.length-1){showStep(-1);recipe.close()}
  else showStep(step+1)
}
get('print').onclick = () => window.print()
window.addEventListener('beforeprint',()=>steps.forEach(item=>item.hidden=false))
window.addEventListener('afterprint',()=>showStep(step))
scale(0)
