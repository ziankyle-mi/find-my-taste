const $=s=>document.querySelector(s)
const looks=[['Box jacket','Black / Cotton canvas','¥32,000'],['Shell parka','Chalk / Ripstop nylon','¥46,000'],['Fold shirt','Ink / Pinstripe wool','¥24,000']]
const images=[...document.images], rack=$('main'), modal=$('dialog')
let n=0,start=null,saves=new Set()
try{saves=new Set(JSON.parse(localStorage.offcut||'[]').filter(i=>looks[i]))}catch{}
function position(dx=0){
 const step=images[0].offsetWidth+3
 images.forEach((img,i)=>{
  img.style.transform='translateX('+((i-n)*step+dx)+'px)'
  img.classList.toggle('focus',i===n)
 })
}
function show(i){
 n=(i+3)%3
 position()
 $('small').textContent='0'+(n+1)+' / 03　 —　 '+looks[n][2]
 $('.label h2').textContent=looks[n][0]
 $('p').textContent=looks[n][1]
 $('#saved').textContent='Saved ('+saves.size+')'
 $('#save').textContent=saves.has(n)?'− Remove from saved':'+ Save look'
}
$('#prev').onclick=()=>show(n-1)
$('#next').onclick=()=>show(n+1)
rack.onpointerdown=e=>{
 if(e.target.closest('.label')||!e.isPrimary)return
 start=e.clientX;rack.setPointerCapture(e.pointerId);rack.classList.add('drag')
}
rack.onpointermove=e=>{if(start!==null)position((e.clientX-start)*.72)}
rack.onpointercancel=rack.onpointerup=e=>{
 if(start===null)return
 const dx=e.clientX-start
 start=null;rack.classList.remove('drag')
 show(n+(e.type==='pointerup'&&Math.abs(dx)>35?-Math.sign(dx):0))
}
$('#save').onclick=()=>{
 if(saves.has(n))saves.delete(n);else saves.add(n)
 try{localStorage.offcut=JSON.stringify([...saves])}catch{}
 show(n)
}
$('#saved').onclick=()=>{
 const list=$('dialog div')
 list.textContent=saves.size?'':'No looks saved yet.'
 for(const i of saves){
  const b=document.createElement('button')
  b.textContent=looks[i][0]+' ↗'
  b.onclick=()=>{modal.close();show(i)}
  list.append(b)
 }
 modal.showModal()
}
$('#close').onclick=()=>modal.close()
addEventListener('resize',()=>position())
addEventListener('keydown',e=>{if(!modal.open&&['ArrowLeft','ArrowRight'].includes(e.key))show(n+(e.key==='ArrowLeft'?-1:1))})
show(0)
