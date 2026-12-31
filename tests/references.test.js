const test = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {runInNewContext} = require('node:vm')

// Small DOM stand-in. Never fetch a thumbnail or visit YouTube during tests.
function element(tag, textContent=''){
  return {
    tag, textContent, children:[], attrs:{}, style:{}, dataset:{},
    removeAttribute(name){delete this.attrs[name]},
    get childElementCount(){ return this.children.length },
    append(...nodes){ this.children.push(...nodes) },
    replaceChildren(...nodes){this.children = nodes},
    showModal(){this.open=true}, close(){this.open=false},
    setAttribute(name,value){ this.attrs[name]=String(value) },
    querySelectorAll(name){ return this.children.filter(child=>child.tag===name) }
  }
}
const context = {element,document:{createElement:element}}
for(const file of ['videos','skills','palettes']){
  runInNewContext(readFileSync(__dirname+'/../ui/'+file+'.js','utf8'),context)
}
function board(term=''){
  const list = element('div')
  context.renderVideos(list,term,true)
  return list.children[0]?.children
}

test('all references have unique actionable briefs, copy controls and lazy snapshot detail',async ()=>{
  let copied
  context.navigator = {clipboard:{async writeText(text){copied = text}}}
  context.clearTimeout = ()=>{}
  context.setTimeout = ()=>{}
  const nodes = new Map()
  context.document.getElementById = id=>{
    if(!nodes.has(id)) nodes.set(id,element('div'))
    return nodes.get(id)
  }
  const [,grid] = board()
  const ids = new Set(), prompts = new Set()
  for(const card of grid.children){
    const [link,tip,actions] = card.children
    assert.equal(card.childElementCount,3)
    const id = new URL(link.href).searchParams.get('v')
    ids.add(id)
    assert.equal(link.href,'https://www.youtube.com/watch?v='+id)
    assert.equal(link.rel,'noopener noreferrer')
    assert.equal(link.download,undefined)
    const base = 'https://i.ytimg.com/vi/'+id+'/'
    assert.equal(link.children[0].children[0].src,base+'hqdefault.jpg')
    assert.ok(tip.children[1].length>20)
    const [open,copyPrompt] = actions.children
    await copyPrompt.onclick()
    assert.ok(copied.includes(link.href))
    assert.ok(copied.includes(tip.children[1]))
    assert.match(copied,/SHOT PLAN\n0[–-]/)
    assert.match(copied,/VISUAL DIRECTION/)
    assert.match(copied,/SOUND & EDIT/)
    assert.match(copied,/EXECUTION & DELIVERY/)
    assert.match(copied,/H\.264 MP4/)
    assert.ok(!copied.includes('[YOUR APP OR WEBSITE]'))
    assert.ok(copied.length>=800)
    prompts.add(copied)
    const original = copied
    assert.equal(copyPrompt.textContent,'Copied')
    open.onclick()
    assert.equal(nodes.get('video-brief').open,true)
    assert.equal(nodes.get('video-brief-watch').href,link.href)
    assert.equal(nodes.get('video-brief-cover').children[0].src,base+'hqdefault.jpg')
    assert.deepEqual(nodes.get('video-brief-stills').children.map(i=>i.src),[1,2,3].map(n=>base+n+'.jpg'))
    const sections=nodes.get('video-brief-content').children
    assert.equal(sections.length,6)
    assert.equal(sections.map(section=>section.children[0].textContent.toUpperCase()+'\n'+section.children[1].textContent).join('\n\n'),original)
    const project=nodes.get('video-project')
    project.value='Still Android launcher';project.oninput()
    await nodes.get('video-brief-copy').onclick()
    assert.ok(copied.includes('Still Android launcher'))
    assert.ok(copied.includes(link.href))
    await nodes.get('video-brief-link').onclick()
    assert.equal(copied,link.href)
    nodes.get('video-brief-close').onclick()
    assert.equal(nodes.get('video-brief').open,false)
  }
  assert.equal(grid.childElementCount,145)
  assert.equal(ids.size,grid.childElementCount)
  assert.equal(prompts.size,grid.childElementCount)
  for(const id of ids) assert.match(id,/^[\w-]{11}$/)
  const originals = 'ISYIEmQxs2M bg3iEHHTGtQ 4SCjXcBeW1E SgmuplXU2iY wwIt5ZvROrs mtPqxJBMXCQ KNAGNQeu5J8 oh8AyMFU5S8 k1Y_dohjajA RRj07Hc3ikU fUFePz0A2bs oYTDHC3gqug'
  for(const id of originals.split(' ')) assert.ok(ids.has(id))
})

test('search, style filters and reset',()=>{
  assert.equal(board('apple')[1].childElementCount,5)
  assert.equal(board('national geographic')[1].childElementCount,13)
  assert.equal(board('cartoon & playful motion')[1].childElementCount,8)
  assert.equal(board('google vids')[1].childElementCount,1)
  assert.equal(board('no such video'),undefined)
  const [bar,grid] = board()
  const buttons = bar.querySelectorAll('button')
  const totals = {
    '':145,
    "Cartoon & playful motion":8,
    "Stylized animation & worlds":6,
    "Stop-motion & tactile":6,
    "Nature documentary":6,
    "Ocean & underwater":7,
    "Space & science visualization":6,
    "Macro & time-lapse":6,
    "Editorial & title design":5,
    "Craft & architecture":5,
    "Experimental film & rhythm":3,'Cinematic storytelling':9,'Launch ads':12,'UI walkthroughs':8,'Explainers':6,'Brand films':5,
    'App showcase reels':11,'Short-form & Reels':7,'Product mockups':6,'Game trailers':5,
    'Websites & scroll':5,'Mobile app flows':4,'Design systems & typography':5,'Onboarding & micro-interactions':4
  }
  assert.equal(buttons.length,Object.keys(totals).length)
  for(const button of buttons.reverse()){
    button.onclick()
    assert.equal(buttons.filter(b=>b.attrs['aria-pressed']==='true').length,1)
    const visible = grid.children.filter(card=>!card.hidden)
    assert.equal(visible.length,totals[button.value])
    if(button.value) assert.ok(visible.every(card=>card.children[0].children[1].children[0].textContent.startsWith(button.value)))
  }
})

test('skill previews open modal with setup guide and sample prompt without images',()=>{
  const opened = []
  context.openSkillPreview = (visible, index) => opened.push({visible, index})
  const list = element('div')
  context.renderSkills(list,'skills','',false)
  assert.equal(list.childElementCount,41)
  list.children.forEach((row, index)=>{
    const trigger = row.children[0].children[0].children[0]
    assert.equal(trigger.tag,'button')
    assert.equal(row.querySelectorAll('img').length,0)
    trigger.onclick()
    const call = opened.at(-1)
    assert.equal(call.index,index)
    assert.equal(call.visible.length,41)
    const skill = call.visible[index]
    assert.ok(skill.prompt.length>15)
    assert.ok(skill.when.length>10)
    assert.ok(skill.result.length>10)
    const guide = context.skillSetupGuide(skill)
    assert.ok(guide.before.length>15)
  })
})

test('palettes render unique prints, copy swatches, compute contrast, export CSS and open previews',async ()=>{
  const opened = []
  context.openPalettePreview = (visible, index) => opened.push({visible, index})
  const list = element('div')
  context.renderPalettes(list,'','')
  assert.equal(list.childElementCount,30)
  const prints = new Set()
  let copied
  context.navigator = {clipboard:{async writeText(text){copied = text}}}
  context.clearTimeout = ()=>{}
  context.setTimeout = ()=>{}
  for(const [index,row] of list.children.entries()){
    const [cover,strip,title,css] = row.children
    assert.equal(strip.childElementCount,5)
    const print = cover.children[0]
    prints.add(print.innerHTML)
    assert.match(print.innerHTML,/^<svg/)
    cover.onclick()
    const call = opened.at(-1)
    assert.equal(call.index,index)
    const pal = call.visible[index]
    assert.equal(print.style.backgroundColor,pal.swatches[0].hex)
    assert.equal(print.style.color,pal.swatches[2].hex)
    assert.ok(print.innerHTML.includes(pal.swatches[4].hex))
    title.onclick()
    assert.equal(opened.at(-1).index,index)
    for(const [i,s] of pal.swatches.entries()){
      assert.match(s.hex,/^#[0-9A-F]{6}$/)
      const chip = strip.children[i]
      assert.equal(chip.style.backgroundColor,s.hex)
      assert.ok(context.contrastRatio(s.hex,chip.style.color)>=4.5)
      await chip.onclick()
      assert.equal(copied,s.hex)
    }
    await css.onclick()
    assert.equal(copied,context.paletteCss(pal))
    assert.ok(context.contrastRatio(pal.swatches[2].hex, pal.swatches[0].hex) >= 7)
    assert.match(context.paletteCss(pal),/:root \{[\s\S]*--accent:/)
  }
  assert.equal(prints.size,30)
  const filtered = element('div')
  context.renderPalettes(filtered,'','Sanzo Wada')
  assert.equal(filtered.childElementCount,6)
  const masters = element('div')
  context.renderPalettes(masters,'','Design Masters')
  assert.equal(masters.childElementCount,11)
})

test('font specimens provide working local files, pairing suggestions, and type filters',async ()=>{
  const source = readFileSync(__dirname+'/../ui/desk.js','utf8')
  const tester = {value:''}
  const specimens = []
  const scope = {get:()=>tester,window:{},document:{createElement:element,querySelectorAll:()=>specimens}}
  runInNewContext(source.slice(source.indexOf('const typeGroups'),source.indexOf('const lightbox')),scope)
  const [faces,local] = runInNewContext('[curatedFonts,localFonts]',scope)
  assert.equal(faces.length,27)
  assert.equal(new Set(faces.map(f=>f.file)).size,27)
  for(const font of faces){
    const path = font.file.replace('/stash/','/ui/').replace(/^\/fonts\//,'/site/fonts/')
    assert.equal(readFileSync(__dirname+'/..'+path).subarray(0,4).toString(),'wOF2')
    assert.ok(faces.some(f=>f.name===font.pair))
    assert.ok(font.note && font.example)
  }
  const pixel = element('div')
  scope.renderFonts(pixel,'','Pixel')
  assert.equal(pixel.childElementCount,3)
  const handwritten = element('div')
  scope.renderFonts(handwritten,'','Handwritten')
  assert.equal(handwritten.childElementCount,5)
  for(const font of local) await scope.detectFace(font)
  const list = element('div')
  scope.renderFonts(list,'','Poster')
  assert.ok(list.children.length>=5)
  for(const row of list.children){
    assert.match(row.children[2].textContent,/^Poster/)
    specimens.push(row.children[3].children[0])
  }
  tester.value = 'Room 202'
  tester.oninput()
  assert.ok(specimens.every(el=>el.textContent==='Room 202'))
  tester.value=''
  tester.oninput()
  assert.equal(specimens[0].textContent,'HIGH WATER')
  const found = element('div')
  scope.renderFonts(found,'night clerk','Editorial')
  assert.equal(found.children[0].children[0].textContent,'Bodoni Moda')
  const installed = element('div')
  scope.renderFonts(installed,'','On this Mac')
  assert.equal(installed.childElementCount,0)
  scope.FontFace = scope.window.FontFace = class { async load(){return this} }
  scope.document.fonts = {add(){}}
  await scope.detectFace(local.find(f=>f.name==='Menlo'))
  scope.renderFonts(installed,'','On this Mac')
  assert.equal(installed.childElementCount,1)
  assert.equal(installed.children[0].children[1].hidden,true)
})

test('vault bgm fades in, holds steady, then subtly fades out to stop before the end',()=>{
  const scope = {}
  runInNewContext(readFileSync(__dirname+'/../ui/bgm.js','utf8'),scope)
  const duration = 187
  const base = runInNewContext('BGM_BASE_VOLUME', scope)
  assert.ok(scope.bgmFadeGain(0.2, duration) < base)
  assert.equal(scope.bgmFadeGain(30, duration), base)
  const near = scope.bgmFadeGain(duration - 8, duration)
  const nearer = scope.bgmFadeGain(duration - 3, duration)
  assert.ok(near > 0 && near < base)
  assert.ok(nearer > 0 && nearer < near)
  assert.equal(scope.bgmFadeGain(duration - 1.2, duration), 0)
  assert.equal(scope.bgmFadeGain(duration, duration), 0)
})
