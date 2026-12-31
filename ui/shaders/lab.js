// This renderer is also embedded verbatim in standalone HTML exports.
function renderer(canvas,source,params){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false})
  if(!gl) throw Error('WebGL 2 is unavailable. Enable hardware acceleration or try another browser.')
  const program=gl.createProgram()
  function attach(type,code){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,code)
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  try{
    attach(gl.VERTEX_SHADER,`#version 300 es
      void main(){
        vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
        gl_Position=vec4(p*2.-1.,0.,1.);
      }`)
    attach(gl.FRAGMENT_SHADER,source)
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  }catch(error){
    gl.deleteProgram(program)
    throw error
  }
  gl.useProgram(program)
  const loc=name=>gl.getUniformLocation(program,name)
  function setColor(location,hex){
    const n=parseInt(hex.slice(1),16)
    gl.uniform3f(location,(n>>16&255)/255,(n>>8&255)/255,(n&255)/255)
  }
  const res=loc('res'),mouse=loc('mouse'),time=loc('time'),strength=loc('strength'),detail=loc('detail'),ink=loc('ink'),bg=loc('bg')
  let frame,last=0,targetX=params.x,targetY=params.y
  function draw(now){
    cancelAnimationFrame(frame)
    if(now && last && !params.paused) params.time+=Math.min(.05,(now-last)/1000)*params.speed
    const ease=now && last ? 1-Math.exp(-Math.max(0,now-last)/85) : 1
    params.x+=(targetX-params.x)*ease
    params.y+=(targetY-params.y)*ease
    last=now||0
    gl.uniform2f(res,gl.drawingBufferWidth,gl.drawingBufferHeight)
    gl.uniform2f(mouse,params.x,params.y)
    gl.uniform1f(time,params.time)
    gl.uniform1f(strength,params.strength)
    gl.uniform1f(detail,params.detail)
    setColor(ink,params.ink)
    setColor(bg,params.bg)
    gl.drawArrays(gl.TRIANGLES,0,3)
    if(!params.paused && params.speed>0 && !document.hidden)frame=requestAnimationFrame(draw)
  }
  const observer=new ResizeObserver(()=>{
    const w=canvas.clientWidth,h=canvas.clientHeight
    const scale=Math.min(devicePixelRatio,2,Math.sqrt(2200000/Math.max(1,w*h)))
    canvas.width=Math.max(1,Math.round(w*scale))
    canvas.height=Math.max(1,Math.round(h*scale))
    gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight)
    draw()
  })
  observer.observe(canvas)
  canvas.onpointermove=e=>{
    const box=canvas.getBoundingClientRect()
    targetX=(e.clientX-box.left)/box.width
    targetY=1-(e.clientY-box.top)/box.height
    if(params.paused || !params.speed)draw()
  }
  const onVis=()=>{last=0;if(document.hidden)cancelAnimationFrame(frame);else if(!params.paused && params.speed>0)draw()}
  document.addEventListener('visibilitychange',onVis)
  draw()
  return {draw,dispose(){
    observer.disconnect()
    document.removeEventListener('visibilitychange',onVis)
    cancelAnimationFrame(frame)
    canvas.onpointermove=null
    gl.useProgram(null)
    gl.deleteProgram(program)
  }}
}

const $=selector=>document.querySelector(selector)
const canvas=$('canvas'),screenBox=$('#screen')
const slug=name=>name.toLowerCase().replaceAll(' ','-')
const isHex=v=>/^#[0-9a-f]{6}$/i.test(v)
const defaults=effect=>({strength:.55,detail:.5,speed:1,opacity:1,time:0,x:.5,y:.5,ink:effect[1],bg:'#030304',paused:matchMedia('(prefers-reduced-motion: reduce)').matches})
const settings=effects.map(defaults)
let current=0,player,feedback,hashTimer,showText=false
function isLightHex(hex){const n=parseInt(hex.slice(1),16);return ((n>>16&255)*.299+(n>>8&255)*.587+(n&255)*.114)>140}
function syncChrome(){
  const p=settings[current],light=isLightHex(p.bg)
  canvas.style.opacity=p.opacity
  screenBox.style.background=p.bg
  $('#theme').textContent=light?'Dark':'Light'
  const copy=$('.preview-copy')
  copy.hidden=!showText
  copy.classList.toggle('is-light',light)
  $('#text-toggle').setAttribute('aria-pressed',String(showText))
}
function writeHash(){
  clearTimeout(hashTimer)
  hashTimer=setTimeout(()=>{
    const p=settings[current]
    const q=new URLSearchParams({k:Math.round(p.strength*100),d:Math.round(p.detail*100),s:Math.round(p.speed*100),o:Math.round(p.opacity*100),ink:p.ink.slice(1),bg:p.bg.slice(1)})
    history.replaceState(null,'','#'+slug(effects[current][0])+'?'+q)
  },120)
}
function readHash(){
  const raw=location.hash.slice(1)
  if(!raw)return 0
  const [name,qs]=raw.split('?')
  const idx=effects.findIndex(([n])=>slug(n)===name)
  if(idx<0)return 0
  const p=settings[idx],q=new URLSearchParams(qs||'')
  const num=(k,min,max)=>{const raw=q.get(k);if(raw===null||raw==='')return null;const v=Number(raw);return Number.isFinite(v)?Math.min(max,Math.max(min,v))/100:null}
  const k=num('k',0,100),d=num('d',0,100),s=num('s',0,200),o=num('o',0,100)
  if(k!==null)p.strength=k
  if(d!==null)p.detail=d
  if(s!==null)p.speed=s
  if(o!==null)p.opacity=o
  const ink=q.get('ink'),bg=q.get('bg')
  if(ink && isHex('#'+ink))p.ink='#'+ink.toLowerCase()
  if(bg && isHex('#'+bg))p.bg='#'+bg.toLowerCase()
  return idx
}
function flash(el,msg,reset){
  el.textContent=msg
  clearTimeout(feedback)
  feedback=setTimeout(()=>el.textContent=reset,1400)
}
function select(index){
  player?.dispose()
  player=null
  current=index
  const effect=effects[index],params=settings[index]
  document.documentElement.style.setProperty('--ink',params.ink)
  document.querySelectorAll('aside button').forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
  $('#knobs').replaceChildren()
  $('textarea').hidden=true
  $('#error').hidden=true
  clearTimeout(feedback)
  $('#copy').textContent='Copy GLSL'
  $('#embed').textContent='Copy Embed'
  $('#play').textContent=params.paused?'Play':'Pause'
  for(const [key,name,max] of [['strength',effect[2],100],['speed','Speed',200],['detail',effect[3],100],['opacity','Opacity',100]]){
    const label=document.createElement('label'),input=document.createElement('input'),output=document.createElement('output')
    input.type='range'
    input.max=max
    input.value=params[key]*100
    input.setAttribute('aria-label',name)
    input.oninput=()=>{
      params[key]=input.valueAsNumber/100
      output.value=key==='speed'?params[key].toFixed(2)+'×':input.value+'%'
      if(key==='opacity')canvas.style.opacity=params[key]
      else player?.draw()
      writeHash()
    }
    output.value=key==='speed'?params[key].toFixed(2)+'×':Math.round(params[key]*100)+'%'
    label.append(name,output,input)
    $('#knobs').append(label)
  }
  for(const [key,name] of [['ink','Ink'],['bg','BG']]){
    const label=document.createElement('label'),input=document.createElement('input')
    label.className='swatch'
    input.type='color'
    input.value=params[key]
    input.setAttribute('aria-label',name+' color')
    input.oninput=()=>{
      params[key]=input.value
      if(key==='ink')document.documentElement.style.setProperty('--ink',input.value)
      syncChrome()
      player?.draw()
      writeHash()
    }
    label.append(name,input)
    $('#knobs').append(label)
  }
  syncChrome()
  try{
    player=renderer(canvas,fragment(effect),params)
  }catch(error){
    $('#error').textContent=error.message
    $('#error').hidden=false
  }
  writeHash()
}
effects.forEach(([name],index)=>{
  const button=document.createElement('button')
  button.textContent=name
  button.onclick=()=>select(index)
  $('aside').append(button)
})
$('#text-toggle').onclick=()=>{
  showText=!showText
  syncChrome()
}
$('#theme').onclick=()=>{
  const p=settings[current]
  const toLight=!isLightHex(p.bg)
  p.bg=toLight?'#f5f3ee':'#0a0a0b'
  p.ink=toLight?'#141413':effects[current][1]
  select(current)
}
$('#play').onclick=()=>{
  const params=settings[current]
  params.paused=!params.paused
  $('#play').textContent=params.paused?'Play':'Pause'
  player?.draw()
}
$('#reset').onclick=()=>{
  settings[current]=defaults(effects[current])
  select(current)
}
function updateFullscreen(){
  $('#expand').textContent=document.fullscreenElement||screenBox.classList.contains('expanded')?'Exit fullscreen':'Fullscreen'
}
$('#expand').onclick=async()=>{
  if(document.fullscreenElement)return document.exitFullscreen()
  if(!screenBox.classList.contains('expanded') && screenBox.requestFullscreen){
    try{await screenBox.requestFullscreen();return}catch{}
  }
  screenBox.classList.toggle('expanded')
  updateFullscreen()
}
document.addEventListener('fullscreenchange',updateFullscreen)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});screenBox.classList.remove('expanded');updateFullscreen();return}
  if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))return
  if(e.code==='Space'){e.preventDefault();$('#play').click()}
  else if(e.key==='r'||e.key==='R')$('#reset').click()
  else if(e.key==='f'||e.key==='F')$('#expand').click()
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault()
    select((current+(e.key==='ArrowDown'?1:-1)+effects.length)%effects.length)
    $('aside button[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})
  }
})
async function copyText(btn,text,label){
  try{
    await navigator.clipboard.writeText(text)
    flash(btn,'Copied',label)
  }catch{
    const area=$('textarea')
    area.value=text
    area.hidden=false
    area.select()
  }
}
$('#copy').onclick=()=>{
  const p=settings[current]
  const head=`// Defaults: ink vec3(${hexToRgb(p.ink)}), bg vec3(${hexToRgb(p.bg)})\n`
  copyText($('#copy'),head+fragment(effects[current]),'Copy GLSL')
}
$('#embed').onclick=()=>{
  const effect=effects[current]
  const snippet=`<canvas id="shader" style="position:fixed;inset:0;width:100vw;height:100dvh;z-index:-1;pointer-events:none;opacity:${settings[current].opacity}"></canvas>
<script>
${renderer.toString()}
const player=renderer(document.getElementById('shader'),${JSON.stringify(fragment(effect))},${JSON.stringify(settings[current])})
</script>`
  copyText($('#embed'),snippet,'Copy Embed')
}
$('#png').onclick=()=>{
  player?.draw()
  const link=document.createElement('a')
  const image=document.createElement('canvas')
  image.width=canvas.width
  image.height=canvas.height
  const ctx=image.getContext('2d')
  ctx.fillStyle=settings[current].bg
  ctx.fillRect(0,0,image.width,image.height)
  ctx.globalAlpha=settings[current].opacity
  ctx.drawImage(canvas,0,0)
  link.href=image.toDataURL('image/png')
  link.download=slug(effects[current][0])+'.png'
  link.click()
}
$('#save').onclick=()=>{
  const effect=effects[current]
  const html=`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${effect[0]}</title><style>body{margin:0;background:${settings[current].bg};color:white}canvas{display:block;width:100vw;height:100dvh;touch-action:none;cursor:crosshair;opacity:${settings[current].opacity}}</style>
<canvas aria-label="${effect[0]}"></canvas><script>
${renderer.toString()}
const params=${JSON.stringify(settings[current])}
try{
  const player=renderer(document.querySelector('canvas'),${JSON.stringify(fragment(effect))},params)
  document.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();params.paused=!params.paused;player.draw()}}
}catch(error){document.body.textContent=error.message}
</script></html>`
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([html],{type:'text/html'}))
  link.download=slug(effect[0])+'.html'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
select(readHash())
