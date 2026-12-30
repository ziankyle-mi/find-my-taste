const regions=[
 {name:'Liyue',guide:'Zhongli',role:'Consultant · Wangsheng Funeral Parlor',
 bio:'Zhongli knows the customs of Liyue down to the smallest detail. For his route, follow the merchants from the harbor to the inn, then leave the road for the stone peaks of Jueyun Karst.',
 stops:[
 ['Liyue Harbor','0','Start at the waterline. Follow the cargo cranes toward the red roofs, then climb to Yujing Terrace for a view across the harbor.','The best view of the ships is from above the markets. Come back after dark to see the lanterns reflected in the water.'],
 ['Wangshu Inn','spot0','Head north to Dihua Marsh. The amber tree on the horizon marks the inn. Take the lift to the balconies above the reeds.','Leave the lift on the upper floor and circle the trunk. From here the stone road looks like a thin ribbon through the wetlands.'],
 ['Qingyun Peak','spot1','Travel west into Jueyun Karst. Climb to the summit and look across the clouds for the three stone bird statues.','Read the inscription at the summit. The bird statues on neighboring peaks are part of the puzzle that opens the way higher.']
 ]},
 {name:'Inazuma',guide:'Yoimiya',role:'Firework maker · Naganohara Fireworks',
 bio:'Yoimiya makes fireworks for the festivals of Narukami Island. Her route starts near the family workshop and follows the path from the city streets into the trees of Mt. Yougou.',
 stops:[
 ['Inazuma City','1','Begin in Hanamizaka near the fireworks shop. Follow the uphill street past the food stalls to the bridge facing Tenshukaku.','Turn around halfway across the bridge. The rooftops step all the way down toward the sea, with the market tucked between them.'],
 ['Chinju Forest','spot3','Walk north into the blue shade of Chinju Forest. Follow the lanterns by the stream and listen for the bake-danuki.','Stay on the stone path to find the statue of Ioroi. Look back through the gates to frame the lanterns in the trees.'],
 ['Grand Narukami Shrine','spot2','Climb Mt. Yougou through the red gates. At the shrine, walk around the Sacred Sakura to see the island spread out below.','The branches of the Sacred Sakura resemble a fox. Approach from the courtyard to see the shape before heading to the outer railing.']
 ]},
 {name:'Sumeru',guide:'Collei',role:'Trainee Forest Ranger · Gandharva Ville',
 bio:'Collei works with the Forest Rangers in Avidya Forest. Her route follows the forest paths toward the Akademiya, then turns south to the trading port.',
 stops:[
 ['Avidya Forest','spot4','Start near Gandharva Ville. Cross the wooden paths above the forest floor and follow the river toward Sumeru City.','Take the raised path through the village before heading down to the river. The platforms give you a close look at the canopy.'],
 ['Sumeru City','2','Enter at the lower market. Follow the ramps around the great tree, past the cafés and up toward the Akademiya.','Visit the Grand Bazaar beneath the city before climbing. Its theater sits at the opposite end of the city’s vertical landscape from the Akademiya.'],
 ['Port Ormos','spot5','Follow the river south to the harbor. Cross the bridge between the two banks and descend to the market by the boats.','Pause on the bridge before going down to the wharf. The two sides of the port wrap around the river and meet the open sea downstream.']
 ]}
]
const sources=[["https://webstatic.hoyoverse.com/upload/uploadstatic/contentweb/20200924/2020092417575222081.jpg","https://static.animecorner.me/2021/07/anime-corner-genshin-7-scaled.jpg","https://upload-static.hoyoverse.com/hoyolab-wiki/2023/06/07/77454259/d6fcede214f785fdd78e92610a1784a6_4991080130173618975.png"].flat(),["https://act-upload.hoyoverse.com/event-ugc-hoyowiki/2024/03/05/44749939/30858f9022109062eef4cbb31e68f54a_5184968474147743871.png","https://upload-os-bbs.hoyolab.com/upload/2021/05/08/1018493/7135e2a95fff25e4530d3458362968a2_3769645199117435249.png?x-oss-process=image%2Fresize%2Cs_1000%2Fauto-orient%2C0%2Finterlace%2C1%2Fformat%2Cwebp%2Fquality%2Cq_70","https://act-upload.mihoyo.com/wiki-user-upload/2025/04/04/317305234/1250f5ecd7c4970839c5a5e9afebdab5_3909526150366305696.png?x-oss-process=image%2Fformat%2Cwebp","https://upload-os-bbs.hoyolab.com/upload/2023/08/23/86779631/ed6da59bb1cf3dd9b50e41e7a3ac5dc0_6168457374083315381.png","https://d.itechpost.com/en/full/108394/gandharva-ville.jpg?f=6b466bf0ece0bb8c9fd00c132b0639ba&w=736","https://upload-bbs.mihoyo.com/upload/2022/09/05/73825971/13ed6de416a0a6ba70a454d07f9feb19_3580505766963762899.jpg?x-oss-process=image%2Fresize%2Cs_600%2Fquality%2Cq_80%2Fauto-orient%2C0%2Finterlace%2C1%2Fformat%2Cjpg"]].flat()
const $=s=>document.querySelector(s),asset=key=>'assets/'+key+'.webp'
const nav=[...document.querySelectorAll('nav button')],audio=['open','stop','paper'].map(key=>new Audio('assets/'+key+'.wav'))
let r=0,s=0,on=false,route=[]
const valid=id=>Number.isInteger(id)&&id>=0&&id<9
try{route=[...new Set(JSON.parse(localStorage.wayfarerStops).filter(valid))]}catch{}
function play(i){if(on){audio[i].volume=.32;audio[i].currentTime=0;audio[i].play().catch(()=>{})}}
function saved(){
 $('#save').textContent=route.includes(r*3+s)?'✓ Saved to route':'+ Save stop'
 $('#book span').textContent=route.length
 try{localStorage.wayfarerStops=JSON.stringify(route)}catch{}
}
function visit(region,index){
 r=region;s=index
 const {name,guide,stops}=regions[r], [title,file,desc]=stops[s]
 $('main').dataset.region=r
 $('#place').src=asset(file);$('#place').alt=title
 $('#person').src=asset('guide'+r);$('#person').alt=guide
 $('.chapter').textContent=name+'　 /　 Stop 0'+(s+1)+' of 03'
 $('h1').textContent=title.replace(/ (\S+)$/, '\n$1')
 $('h1').style.setProperty('--size',Math.min(10,101/title.length)+'vw')
 $('article p').textContent=desc
 $('#guide').textContent='Meet '+guide+' ↗'
 nav.forEach((b,i)=>b.setAttribute('aria-pressed',r===i))
 $('#stops').replaceChildren()
 stops.forEach(([place],i)=>{
  const b=document.createElement('button')
  b.textContent=place;b.setAttribute('aria-current',i===s)
  b.onclick=()=>{play(1);visit(r,i);$('#stops').children[i].focus({preventScroll:true})}
  $('#stops').append(b)
 })
 saved()
}
nav.forEach((b,i)=>b.onclick=()=>{play(0);visit(i,0)})
function step(n){const id=(r*3+s+n+9)%9;play(1);visit(Math.floor(id/3),id%3)}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
$('#save').onclick=()=>{
 const id=r*3+s
 if(route.includes(id))route.splice(route.indexOf(id),1)
 else route.push(id)
 play(1);saved()
}
const stop=id=>regions[Math.floor(id/3)].stops[id%3]
function journal(){
 const list=$('#saved')
 list.textContent=route.length?'':'Choose “Save stop” at any destination to start your route.'
 $('#copy').hidden=!route.length;$('#copy').textContent='Copy itinerary';$('textarea').hidden=true
 route.forEach((id,i)=>{
  const row=document.createElement('div'),go=document.createElement('button'),remove=document.createElement('button')
  row.className='entry';go.textContent=(i+1)+'. '+stop(id)[0]
  go.onclick=()=>{$('#journal').close();visit(Math.floor(id/3),id%3)}
  remove.textContent='Remove'
  remove.onclick=()=>{route.splice(i,1);saved();journal()}
  row.append(go,remove);list.append(row)
 })
}
$('#book').onclick=()=>{play(2);journal();$('#journal').showModal()}
$('#copy').onclick=async()=>{
 const text=route.map((id,i)=>(i+1)+'. '+stop(id)[0]+' — '+regions[Math.floor(id/3)].name+'\n'+stop(id)[2]).join('\n\n')
 try{await navigator.clipboard.writeText(text);$('#copy').textContent='Copied ✓'}
 catch{$('textarea').value=text;$('textarea').hidden=false;$('textarea').select();$('#copy').textContent='Select and copy below'}
}
$('#guide').onclick=()=>{
 const g=regions[r]
 $('#bio small').textContent=g.role;$('#bio h2').textContent=g.guide;$('#bio p').textContent=g.bio
 $('#bio h3').textContent=g.stops[s][0];$('#bio p:last-child').textContent=g.stops[s][3]
 play(2);$('#bio').showModal()
}
$('#sound').onclick=e=>{on=!on;e.target.textContent=on?'Sound on':'Sound off';e.target.setAttribute('aria-pressed',on);play(1)}
function credit(title,url){
 const a=document.createElement('a');a.href=url;a.textContent=title+' ↗';a.target='_blank';a.rel='noopener'
 $('#sources').append(a)
}
credit('Character portraits · GenshinDev','https://github.com/genshindev/api/tree/main/assets/images/characters')
regions.forEach(region=>region.stops.forEach(([title,file])=>credit(title,sources[file.startsWith('spot')?3+Number(file.slice(4)):Number(file)])))
$('#credit').onclick=()=>$('#info').showModal()
document.addEventListener('keydown',e=>{
 if(!$('dialog[open]')&&['ArrowRight','ArrowLeft'].includes(e.key))step(e.key==='ArrowRight'?1:-1)
})
let start
$('main').onpointerdown=e=>{if(e.target.closest('button'))return;start=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}
$('main').onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>55)step(e.clientX<start?1:-1);start=null}
$('main').onpointercancel=()=>start=null
visit(0,0)
