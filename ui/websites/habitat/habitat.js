const $=s=>document.querySelector(s)
const levels=[...document.querySelectorAll('nav button')]
const views=['Living room','Bedroom','Roof terrace']
const copy=[
'A house built around a tree. In Malabon, the courtyard gives the rain a way through all three levels.',
'A gap in the roof lets the tree grow past the parapet. Runoff follows the inner edge into the courtyard below.',
'Timber screens shade the bedroom. From the bed, the canopy sits just above eye level.',
'Five steps lift the living room above the pool. Rain gathers under the tree, just beyond the open stair.'
]
let current=-1
function update(){
 const n=Math.round(3*scrollY/(document.documentElement.scrollHeight-innerHeight))
 if(n===current||n<0||n>3)return
 current=n
 $('.model').classList.toggle('separate',n!==0)
 levels.forEach((b,i)=>b.setAttribute('aria-current',i===n))
 document.querySelectorAll('.drawing img').forEach((im,i)=>im.classList.toggle('active',n>0&&i===4-n))
 $('p').textContent=copy[n]
 $('#next').textContent=['↓   Scroll to separate','↓   Bedroom','↓   Living room','↑   Reassemble'][n]
 $('#fig').textContent='Fig. 0'+(n+1)+' / 04'
 $('#visit').firstChild.textContent=n===1?'View roof ':'View inside '
}
function jump(n){scrollTo(0,n*(document.documentElement.scrollHeight-innerHeight)/3)}
levels.forEach((btn,i)=>btn.onclick=()=>jump(i))
$('#next').onclick=()=>jump((current+1)%4)
addEventListener('scroll',update);addEventListener('resize',update);update()
$('#visit').onclick=()=>{
 const i=current===0?0:3-current
 $('dialog img').src='view'+i+'.webp'
 $('dialog img').alt=views[i]
 $('dialog span').textContent=views[i]+' / House for Rain'
 $('dialog').showModal()
}
$('dialog button').onclick=()=>$('dialog').close()
for(let i=0;i<140;i++){
 const drop=document.createElement('div')
 drop.style.cssText='left:'+Math.random()*124+'%;animation-duration:'+(0.5+Math.random()*.45)+'s;animation-delay:-'+Math.random()+'s'
 $('#drops').append(drop)
}
const audio=$('audio')
audio.volume=.24
function toggle(btn,on){btn.setAttribute('aria-pressed',on);btn.querySelector('b').textContent=on?'on':'off'}
function rain(on){
 $('main').classList.toggle('wet',on);toggle($('#rain'),on)
 if(!on){audio.pause();toggle($('#sound'),false)}
}
$('#rain').onclick=()=>rain(!$('main').classList.contains('wet'))
$('#sound').onclick=()=>{
 if(audio.paused){rain(true);audio.play().catch(()=>toggle($('#sound'),false))}
 else audio.pause()
 toggle($('#sound'),!audio.paused)
}
