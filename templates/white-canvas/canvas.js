// Source rectangles in the supplied art board. Each object moves independently.
const samples = [
 ['Coastline.mov','Templates',58,102,633,410,'polygon(0 12%,94% 0,100% 91%,0 100%)'],
 ['Typeset.md','Skills',742,100,309,356],
 ['Motion.md','Skills',1184,108,300,215],
 ['Room tone.wav','SFX',72,580,314,284],
 ['Blue hour.aep','Templates',396,535,651,346],
 ['Clicks.wav','SFX',1045,410,520,382,'polygon(12% 0,100% 16%,100% 100%,70% 100%,0 76%,0 64%)']
]
const $ = id => document.getElementById(id)
const board = document.querySelector('section')
const main = document.querySelector('main')
const tabs = [...document.querySelectorAll('nav button')]
let category='All', zoom=1, scale=1, x=0, y=0, hand=false, drag, layer=1
let entries=[]
function add([name,kind,left,top,width,height,clip],file){
  const button=document.createElement('button')
  const label=document.createElement('span')
  const url=file && URL.createObjectURL(file)
  const art=document.createElement(!file?'i':file.type.startsWith('image/')?'img':'b')
  if(!file){
    art.style.cssText='--factor:'+width/height+';--ratio:'+width+'/'+height+';--clip:'+(clip||'none')+
      ';--pos:'+left/(1586-width)*100+'% '+top/(992-height)*100+'%'+
      ';--size:'+158600/width+'% '+99200/height+'%'
  }else if(art.tagName==='IMG'){art.src=url;art.alt='';art.draggable=false}
  else art.textContent=name.split('.').pop().slice(0,6)
  label.textContent=name
  button.className='object'
  button.append(art,label)
  board.append(button)
  const item={name,kind,left,top,width,height,button,file}
  entries.push(item)
  button.onclick=()=>{
    if(hand || drag?.moved)return
    $('detail').replaceChildren(art.cloneNode())
    $('caption').textContent=name+(file?'':' · Visual sample')
    $('save').hidden=!file
    if(file){$('save').href=url;$('save').download=name}
    $('preview').showModal()
  }
  button.onkeydown=e=>{
    const move={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
    if(move){e.preventDefault();item.x+=move[0]*14;item.y+=move[1]*14;position(item)}
  }
}
function position(o){
  Object.assign(o.button.style,{left:o.x+'px',top:o.y+'px',width:o.w+'px'})
}
function paint(){
  board.style.transform='translate('+x+'px,'+y+'px) scale('+scale*zoom+')'
  $('fit').textContent=Math.round(zoom*100)+'%'
}
function layout(){
  const narrow=innerWidth<=720
  const t=document.querySelector('header').offsetHeight
  const area=Math.max(innerHeight-t-76,150)
  const visible=entries.filter(o=>!o.button.hidden)
  const cols=narrow?2:3
  const arranged=narrow||visible.length>6||category!=='All'||$('query').value
  const width=arranged?cols*500:1586
  const height=arranged?Math.max(2,Math.ceil(visible.length/cols))*410:820
  scale=Math.min(innerWidth/width,area/height)
  x=(innerWidth-width*scale)/2
  y=t+(area-height*scale)/2
  zoom=1
  board.style.setProperty('--type',Math.max(18,Math.min(42,14/scale))+'px')
  visible.forEach((o,i)=>{
    o.w=arranged?Math.min(480,320*o.width/o.height):o.width
    o.x=arranged?(i%cols)*500+(500-o.w)/2:o.left
    o.y=arranged?Math.floor(i/cols)*410+(340-o.w*o.height/o.width)/2:o.top-82
    position(o)
  })
  paint()
}
function filter(){
  for(const o of entries) o.button.hidden=(category!=='All'&&category!==o.kind)||!o.name.toLowerCase().includes($('query').value.toLowerCase())
  for(const b of tabs)b.setAttribute('aria-pressed',b.textContent===category)
  $('status').textContent=entries.every(o=>o.button.hidden)?'No matching objects.':''
  layout()
}
function magnify(ratio){
  const next=Math.max(.4,Math.min(3,zoom*ratio))
  x=innerWidth/2+(x-innerWidth/2)*next/zoom
  y=innerHeight/2+(y-innerHeight/2)*next/zoom
  zoom=next
  paint()
}
function mode(pan){
  hand=pan
  main.classList.toggle('hand',pan)
  $('pan').setAttribute('aria-pressed',pan)
  $('pointer').setAttribute('aria-pressed',!pan)
}
main.onpointerdown=e=>{
  if(!e.isPrimary)return
  const item=!hand&&entries.find(o=>o.button.contains(e.target))
  drag={item,sx:e.clientX,sy:e.clientY,x:item?item.x:x,y:item?item.y:y}
  if(item)item.button.style.zIndex=++layer
  ;(item?item.button:main).setPointerCapture(e.pointerId)
}
main.onpointermove=e=>{
  if(!drag||!e.isPrimary||!e.buttons)return
  const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy
  if(Math.hypot(dx,dy)<4&&!drag.moved)return
  drag.moved=true
  if(drag.item){
    drag.item.x=drag.x+dx/(scale*zoom)
    drag.item.y=drag.y+dy/(scale*zoom)
    position(drag.item)
  }else{x=drag.x+dx;y=drag.y+dy;paint()}
}
main.onpointercancel=()=>drag=null
main.onpointerup=()=>setTimeout(()=>drag=null,0)
$('plus').onclick=()=>magnify(1.2)
$('minus').onclick=()=>magnify(1/1.2)
$('fit').onclick=layout
$('pan').onclick=()=>mode(true)
$('pointer').onclick=()=>mode(false)
$('close').onclick=()=>$('preview').close()
$('search').onclick=()=>{
  $('query').hidden=!$('query').hidden
  if($('query').hidden){$('query').value='';filter()}else $('query').focus()
}
$('query').oninput=filter
$('query').onkeydown=e=>{if(e.key==='Escape')$('search').click()}
for(const b of tabs)b.onclick=()=>{category=b.textContent;filter()}
$('home').onclick=()=>{$('query').value='';$('query').hidden=true;mode(false);tabs[0].click()}
$('add').onclick=()=>$('picker').click()
$('picker').onchange=e=>{
  for(const file of e.target.files)add([file.name,category==='All'?'Templates':category,0,0,400,300],file)
  e.target.value=''
  $('query').value=''
  mode(false)
  filter()
  $('status').textContent='Added for this session. Reloading clears local files.'
}
for(const sample of samples)add(sample)
window.onresize=layout
filter()
