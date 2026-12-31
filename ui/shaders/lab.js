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
  const res=loc('res'),mouse=loc('mouse'),time=loc('time'),strength=loc('strength'),detail=loc('detail')
  let frame,last=0
  function draw(now){
    cancelAnimationFrame(frame)
    if(now && last && !params.paused) params.time+=Math.min(.05,(now-last)/1000)*params.speed
    last=now||0
    gl.uniform2f(res,gl.drawingBufferWidth,gl.drawingBufferHeight)
    gl.uniform2f(mouse,params.x,params.y)
    gl.uniform1f(time,params.time)
    gl.uniform1f(strength,params.strength)
    gl.uniform1f(detail,params.detail)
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
    params.x=(e.clientX-box.left)/box.width
    params.y=1-(e.clientY-box.top)/box.height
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
const defaults=()=>({strength:.55,detail:.5,speed:1,time:0,x:.5,y:.5,paused:matchMedia('(prefers-reduced-motion: reduce)').matches})
const settings=effects.map(defaults)
let current=0,player,feedback
function select(index){
  player?.dispose()
  player=null
  current=index
  const effect=effects[index],params=settings[index]
  document.documentElement.style.setProperty('--ink',effect[1])
  document.querySelectorAll('aside button').forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
  $('#knobs').replaceChildren()
  $('textarea').hidden=true
  $('#error').hidden=true
  clearTimeout(feedback)
  $('#copy').textContent='Copy GLSL'
  $('#play').textContent=params.paused?'Play':'Pause'
  for(const [key,name,max] of [['strength',effect[2],100],['speed','Speed',200],['detail',effect[3],100]]){
    const label=document.createElement('label'),input=document.createElement('input'),output=document.createElement('output')
    input.type='range'
    input.max=max
    input.value=params[key]*100
    input.setAttribute('aria-label',name)
    input.oninput=()=>{
      params[key]=input.valueAsNumber/100
      output.value=key==='speed'?params[key].toFixed(2)+'×':input.value+'%'
      player?.draw()
    }
    input.oninput()
    label.append(name,output,input)
    $('#knobs').append(label)
  }
  try{
    player=renderer(canvas,fragment(effect),params)
  }catch(error){
    $('#error').textContent=error.message
    $('#error').hidden=false
  }
}
effects.forEach(([name],index)=>{
  const button=document.createElement('button')
  button.textContent=name
  button.onclick=()=>select(index)
  $('aside').append(button)
})
$('#play').onclick=()=>{
  const params=settings[current]
  params.paused=!params.paused
  $('#play').textContent=params.paused?'Play':'Pause'
  player?.draw()
}
$('#reset').onclick=()=>{
  settings[current]=defaults()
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
  if(e.key==='Escape'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});screenBox.classList.remove('expanded');updateFullscreen()}
})
$('#copy').onclick=async()=>{
  const source=fragment(effects[current])
  try{
    await navigator.clipboard.writeText(source)
    $('#copy').textContent='Copied'
    clearTimeout(feedback)
    feedback=setTimeout(()=>$('#copy').textContent='Copy GLSL',1400)
  }catch{
    const area=$('textarea')
    area.value=source
    area.hidden=false
    area.select()
  }
}
$('#save').onclick=()=>{
  const effect=effects[current]
  const html=`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${effect[0]}</title><style>body{margin:0;background:black;color:white}canvas{display:block;width:100vw;height:100dvh;touch-action:none;cursor:crosshair}</style>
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
  link.download=effect[0].toLowerCase().replaceAll(' ','-')+'.html'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
select(0)
