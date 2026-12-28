const test = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {runInNewContext} = require('node:vm')

// Small DOM stand-in. Never fetch a thumbnail or visit YouTube during tests.
function element(tag, textContent=''){
  return {
    tag, textContent, children:[], attrs:{},
    get childElementCount(){ return this.children.length },
    append(...nodes){ this.children.push(...nodes) },
    setAttribute(name,value){ this.attrs[name]=String(value) },
    querySelectorAll(name){ return this.children.filter(child=>child.tag===name) }
  }
}
const context = {element,document:{createElement:element}}
for(const file of ['videos','skills']){
  runInNewContext(readFileSync(__dirname+'/../ui/'+file+'.js','utf8'),context)
}
function board(term=''){
  const list = element('div')
  context.renderVideos(list,term,true)
  return list.children[0]?.children
}

test('all references link to YouTube with matching thumbnails and lazy stills',()=>{
  const [,grid] = board()
  const ids = new Set()
  for(const card of grid.children){
    const [link,tip,frames] = card.children
    const id = new URL(link.href).searchParams.get('v')
    ids.add(id)
    assert.equal(link.href,'https://www.youtube.com/watch?v='+id)
    assert.equal(link.rel,'noopener noreferrer')
    assert.equal(link.download,undefined)
    const base = 'https://i.ytimg.com/vi/'+id+'/'
    assert.equal(link.children[0].children[0].src,base+'hqdefault.jpg')
    assert.ok(tip.children[1].length>20)
    assert.equal(frames.childElementCount,1)
    frames.open = true
    frames.ontoggle()
    frames.ontoggle()
    assert.equal(frames.childElementCount,2)
    assert.deepEqual(frames.children[1].children.map(i=>i.src),[1,2,3].map(n=>base+n+'.jpg'))
  }
  assert.equal(grid.childElementCount,33)
  assert.equal(ids.size,grid.childElementCount)
  for(const id of ids) assert.match(id,/^[\w-]{11}$/)
  const originals = 'ISYIEmQxs2M bg3iEHHTGtQ 4SCjXcBeW1E SgmuplXU2iY wwIt5ZvROrs mtPqxJBMXCQ KNAGNQeu5J8 oh8AyMFU5S8 k1Y_dohjajA RRj07Hc3ikU fUFePz0A2bs oYTDHC3gqug'
  for(const id of originals.split(' ')) assert.ok(ids.has(id))
})

test('search, style filters and reset',()=>{
  assert.equal(board('apple')[1].childElementCount,2)
  assert.equal(board('google vids')[1].childElementCount,1)
  assert.equal(board('no such video'),undefined)
  const [bar,grid] = board()
  const buttons = bar.querySelectorAll('button')
  const totals = {'':33,'Cinematic storytelling':9,'Launch ads':8,'UI walkthroughs':6,'Explainers':5,'Brand films':5}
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
  assert.equal(list.childElementCount,53)
  list.children.forEach((row, index)=>{
    const trigger = row.children[0].children[0].children[0]
    assert.equal(trigger.tag,'button')
    assert.equal(row.querySelectorAll('img').length,0)
    trigger.onclick()
    const call = opened.at(-1)
    assert.equal(call.index,index)
    assert.equal(call.visible.length,53)
    const skill = call.visible[index]
    assert.ok(skill.prompt.length>15)
    assert.ok(skill.when.length>10)
    assert.ok(skill.result.length>10)
    const guide = context.skillSetupGuide(skill)
    assert.ok(guide.before.length>15)
  })
})
