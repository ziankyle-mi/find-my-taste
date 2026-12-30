const dex=[
[25,"Pikachu",40,6,[13],[35,55,40,50,50,90]],
[54,"Psyduck",80,19.6,[11],[50,52,48,65,50,55]],
[79,"Slowpoke",120,36,[11,14],[90,65,65,40,40,15]],
[94,"Gengar",150,40.5,[8,4],[60,65,60,130,75,110]],
[143,"Snorlax",210,460,[1],[160,110,65,65,110,30]],
[149,"Dragonite",220,210,[16,3],[91,134,95,100,100,80]],
[152,"Chikorita",90,6.4,[12],[45,49,65,49,65,45]],
[175,"Togepi",30,1.5,[18],[35,20,65,40,65,20]],
[185,"Sudowoodo",120,38,[6],[70,100,115,30,65,30]],
[197,"Umbreon",100,27,[17],[95,65,110,60,130,65]],
[214,"Heracross",150,54,[7,2],[80,125,75,40,95,85]],
[249,"Lugia",520,216,[14,3],[106,90,130,90,154,110]],
[252,"Treecko",50,5,[12],[40,45,35,65,55,70]],
[255,"Torchic",40,2.5,[10],[45,60,40,70,50,45]],
[282,"Gardevoir",160,48.4,[14,18],[68,65,65,125,115,80]],
[302,"Sableye",50,11,[17,8],[50,75,75,65,65,50]],
[306,"Aggron",210,360,[9,6],[70,110,180,60,60,50]],
[383,"Groudon",350,950,[5],[100,150,140,100,90,90]],
[393,"Piplup",40,5.2,[11],[53,51,53,61,56,40]],
[403,"Shinx",50,9.5,[13],[45,65,34,40,34,45]],
[427,"Buneary",40,5.5,[1],[55,66,44,44,56,85]],
[445,"Garchomp",190,95,[16,5],[108,130,95,80,85,102]],
[448,"Lucario",120,54,[2,9],[70,110,70,115,70,90]],
[483,"Dialga",540,683,[9,16],[100,120,120,150,100,90]],
[495,"Snivy",60,8.1,[12],[45,45,55,45,55,63]],
[501,"Oshawott",50,5.9,[11],[55,55,45,63,45,45]],
[571,"Zoroark",160,81.1,[17],[60,105,60,120,60,105]],
[595,"Joltik",10,0.6,[7,13],[50,47,50,57,50,65]],
[612,"Haxorus",180,105.5,[16],[76,147,90,60,70,97]],
[644,"Zekrom",290,345,[16,13],[100,150,120,120,100,90]],
[103,"Alolan Exeggutor",1090,415.6,[12,16],[95,105,85,125,75,45]]
]
const types=["identifier","normal","fighting","flying","poison","ground","rock","bug","ghost","steel","fire","water","grass","electric","psychic","ice","dragon","dark","fairy"]
const chart=[[],[0,1,1,1,1,1,0.5,1,0,0.5,1,1,1,1,1,1,1,1,1],[0,2,1,0.5,0.5,1,2,0.5,0,2,1,1,1,1,0.5,2,1,2,0.5],[0,1,2,1,1,1,0.5,2,1,0.5,1,1,2,0.5,1,1,1,1,1],[0,1,1,1,0.5,0.5,0.5,1,0.5,0,1,1,2,1,1,1,1,1,2],[0,1,1,0,2,1,2,0.5,1,2,2,1,0.5,2,1,1,1,1,1],[0,1,0.5,2,1,0.5,1,2,1,0.5,2,1,1,1,1,2,1,1,1],[0,1,0.5,0.5,0.5,1,1,1,0.5,0.5,0.5,1,2,1,2,1,1,2,0.5],[0,0,1,1,1,1,1,1,2,1,1,1,1,1,2,1,1,0.5,1],[0,1,1,1,1,1,2,1,1,0.5,0.5,0.5,1,0.5,1,2,1,1,2],[0,1,1,1,1,1,0.5,2,1,2,0.5,0.5,2,1,1,2,0.5,1,1],[0,1,1,1,1,2,2,1,1,1,2,0.5,0.5,1,1,1,0.5,1,1],[0,1,1,0.5,0.5,2,2,0.5,1,0.5,0.5,2,0.5,1,1,1,0.5,1,1],[0,1,1,2,1,0,1,1,1,1,1,2,0.5,0.5,1,1,0.5,1,1],[0,1,2,1,2,1,1,1,1,0.5,1,1,1,1,0.5,1,1,0,1],[0,1,1,2,1,2,1,1,1,0.5,0.5,0.5,2,1,1,0.5,2,1,1],[0,1,1,1,1,1,1,1,1,0.5,1,1,1,1,1,1,2,1,0],[0,1,0.5,1,1,1,1,1,2,1,1,1,1,1,2,1,1,0.5,0.5],[0,1,2,1,0.5,1,1,1,1,0.5,0.5,1,1,1,1,1,2,2,1]]
const $=q=>document.querySelector(q)
const art=id=>'assets/'+id+'.webp'
const palette=['','#e5dac4','#ef946d','#bae5ff','#ca9fe9','#e1b079','#d8c29d','#c4dc62','#a997d5','#b0c6d6','#ff8053','#82c8ff','#a8d885','#ffda29','#f09cbb','#9be4ea','#a8acee','#baa9a3','#fabcd9']
const number=id=>'#'+String(id).padStart(4,'0')
const label=row=>row[4].map(t=>types[t]).join(' / ')
const multiplier=(row,t)=>row[4].reduce((v,d)=>v*chart[t][d],1)
const byId=id=>dex.find(a=>a[0]===Number(id))
const sequence=[25,94,149,143,54,448,644,...dex.map(r=>r[0]).filter(id=>![25,94,149,143,54,448,644].includes(id))]
const pick=[...document.querySelectorAll('.pick select')]
let current=25,second=94,compare=false
const rotate=offset=>sequence[(sequence.indexOf(current)+offset+sequence.length)%sequence.length]
function fitName(){
 const title=$('h1')
 title.style.transform='none'
 if(!title.offsetWidth)return
 const width=innerWidth*(innerWidth<=760?.83:.46)
 title.style.transform='scaleX('+Math.min(1.35,width/title.offsetWidth)+')'
}
window.addEventListener('resize',fitName)
document.fonts.ready.then(fitName)
function render(id){
 current=id
 const row=byId(id),name=row[1]
 document.body.style.setProperty('--tone',palette[row[4][0]])
 $('#art').src=art(id);$('#art').alt=name
 $('h1').textContent=name.replace(' ','\n')
 $('h1').style.setProperty('--size',(name.includes(' ')?'min(9vw,14vh)':'21vw'))
 fitName()
 
 $('.species').textContent=number(id)+'　/　'+label(row)
 $('.num').textContent='Base stat total — '+row[5].reduce((a,b)=>a+b)
 $('#weak').innerHTML=types.map((name,t)=>t&&multiplier(row,t)>1?'<span>'+name+' <b>×'+multiplier(row,t)+'</b></span>':'').join('')||'None'
 $('#position').textContent=String(sequence.indexOf(id)+1).padStart(2,'0')+' / '+sequence.length
 const rail=$('#roster')
 rail.replaceChildren()
 for(let k=-3;k<=3;k++){
  const next=rotate(k),btn=document.createElement('button')
  btn.setAttribute('aria-current',k===0?'true':'false')
  btn.title=byId(next)[1]
  btn.innerHTML='<img src="'+art(next)+'" alt="'+btn.title+'">'
  btn.onclick=()=>{render(next);if(btn.matches(':focus-visible'))rail.children[3].focus()}
  rail.append(btn)
 }
}
for(const row of dex)for(const sel of pick)sel.add(new Option(row[1],row[0]))
types.slice(1).forEach((t,i)=>$('#filter').add(new Option(t,i+1)))
function search(){
 const q=$('input').value.trim().toLowerCase().replace(/^#/,'')
 const type=Number($('#filter').value),list=$('#list')
 list.replaceChildren()
 for(const row of dex){
  const [id,name]=row
  if(type&&!row[4].includes(type))continue
  if(!name.toLowerCase().includes(q)&&Number(q)!==id)continue
  const btn=document.createElement('button')
  btn.innerHTML='<img src="'+art(id)+'" alt="">'+name+'<span>'+label(row)+'</span>'
  btn.onclick=()=>{render(id);$('#index').close()}
  list.append(btn)
 }
 if(!list.childElementCount)list.textContent='No matches. Try another name or type.'
 list.scrollTop=0
}
$('input').oninput=$('#filter').onchange=search
$('#search').onclick=()=>{search();$('#index').showModal();$('input').focus()}
function fill(){
 const rows=pick.slice(0,compare?2:1).map(s=>byId(s.value))
 $('#sheet').style.setProperty('--cols',rows.length)
 $('#profiles').innerHTML=rows.map(([id,name,h,w])=>'<div><img src="'+art(id)+'" alt="'+name+'"><b>'+label(byId(id))+'</b><br>'+h/100+' m · '+w+' kg</div>').join('')
 const line=(key,cells)=>'<div class="row"><span>'+key+'</span>'+cells.join('')+'</div>'
 $('#stats').innerHTML=['HP','Attack','Defense','Sp. Atk','Sp. Def','Speed'].map((s,i)=>line(s,rows.map(r=>'<b>'+r[5][i]+'</b>'))).join('')
 $('#damage').innerHTML=types.slice(1).map((s,i)=>line(s,rows.map(r=>{
  const x=multiplier(r,i+1)
  return '<b class="'+(x>1?'weak':x<1?'resist':'')+'">'+x+'×</b>'
 }))).join('')
}
function openSheet(both){
 compare=both
 if(second===current)second=rotate(1)
 pick[0].value=current;pick[1].value=second;pick[1].hidden=!both
 $('#sheet h2').textContent=both?'Compare':'Matchup'
 $('#swap').textContent=both?'Single profile':'Compare two ↗'
 fill()
 if(!$('#sheet').open)$('#sheet').showModal()
 $('#sheet').scrollTop=0
}
pick[0].onchange=()=>{render(Number(pick[0].value));fill()}
pick[1].onchange=()=>{second=Number(pick[1].value);fill()}
$('#swap').onclick=()=>openSheet(!compare)
$('#versus').onclick=()=>openSheet(true)
$('#show').onclick=()=>openSheet(false)
$('#next').onclick=()=>render(rotate(1))
$('#prev').onclick=()=>render(rotate(-1))
$('#notes').onclick=()=>$('#about').showModal()
document.addEventListener('keydown',e=>{
 if(!$('dialog[open]')&&['ArrowLeft','ArrowRight'].includes(e.key))render(rotate(e.key==='ArrowLeft'?-1:1))
})
let start
$('main').onpointerdown=e=>{
 if(e.target.closest('button'))return
 start=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)
}
$('main').onpointercancel=()=>start=null
$('main').onpointerup=e=>{
 if(start!=null&&Math.abs(e.clientX-start)>42)render(rotate(e.clientX<start?1:-1))
 start=null
}
render(current)
