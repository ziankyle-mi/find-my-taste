const $=s=>document.querySelector(s)
const form=$('form'), dish=$('.dish')
let sound=false
const sounds=['tick','slip','bowl'].map(n=>new Audio('assets/'+n+'.wav'))
function play(i){if(sound){sounds[i].currentTime=0;sounds[i].play().catch(()=>{})}}
$('#sound').onclick=e=>{
 sound=!sound;e.target.textContent=sound?'Sound on':'Sound off'
 e.target.setAttribute('aria-pressed',sound);play(2)
}
function update(){
 let total=850
 const extras=[]
 for(const item of form.querySelectorAll('[type=checkbox]')){
  $('.'+item.name).classList.toggle('off',!item.checked)
  if(item.checked){total+=Number(item.value);extras.push(item.labels[0].querySelector('span').textContent)}
 }
 dish.className='dish '+form.elements.broth.value
 $('output').value='¥'+total.toLocaleString('en-US')
 const recipe=$('input[name=broth]:checked + span').textContent+' · '+form.elements.noodles.value+' noodles'
 $('img').alt=recipe+' with '+(extras.join(', ')||'no extras')
 $('section p').textContent=recipe+'\n'+(extras.join(' · ')||'No extras')+'\n'+$('output').value
}
form.onchange=()=>{update();play(0)}
update()
form.onsubmit=e=>{
 e.preventDefault()
 if(form.hidden)return
 play(1);dish.classList.add('serving')
 form.hidden=true;$('section').hidden=false;$('.edit').focus({preventScroll:true})
 setTimeout(()=>{dish.classList.remove('serving');if(form.hidden)play(2)},930)
}
$('.edit').onclick=()=>{
 $('section').hidden=true;form.hidden=false;dish.classList.remove('serving')
 $('input:checked').focus({preventScroll:true});play(1)
}
let start
$('.send').onpointerdown=e=>{start=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}
$('.send').onpointerup=e=>{if(start-e.clientY>45)form.requestSubmit()}
