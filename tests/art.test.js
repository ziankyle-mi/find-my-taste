const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const {execFileSync}=require('node:child_process')
const base=path.join(__dirname,'..')
const read=p=>fs.readFileSync(path.join(base,p))
const ctx={
  Blob,TextEncoder,console,Response,
  FileReader:class{
    async readAsDataURL(blob){
      this.result='data:'+blob.type+';base64,'+Buffer.from(await blob.arrayBuffer()).toString('base64')
      this.onload()
    }
  },
  async fetch(url){
    let file=url.replace('/stash/','ui/').replace(/^\/fonts\//,'site/fonts/')
    if(url.startsWith('/api/files/')){
      const slug=url.split('/')[3]
      file='vault/sfx/'+slug[0].toUpperCase()+slug.slice(1).replaceAll('-',' ')+'.wav'
    }
    return new Response(read(file),{headers:{'Content-Type':file.endsWith('woff2')?'font/woff2':'image/webp'}})
  }
}
const desk=read('ui/desk.js').toString()
vm.createContext(ctx)
vm.runInContext(desk.slice(desk.indexOf('function bundledFont'),desk.indexOf('const localFonts')),ctx)
for(const file of ['collections','resources','examples'])vm.runInContext(read('ui/art/'+file+'.js').toString(),ctx)
const {editions,artFiles:f,artExamples:ex}=vm.runInContext('({editions,artFiles,artExamples})',ctx)
test('collection references, semantic colors and generated resources',()=>{
  assert.equal(new Set(editions.map(d=>d.id)).size,8)
  for(const d of editions){
    assert.equal(d.traits.length,5)
    assert.equal(d.refs.length,6)
    assert.equal(d.colors.reduce((n,c)=>n+c[3],0),100)
    for(const related of d.related)assert.ok(editions.some(x=>x.id===related))
    for(const c of d.colors){
      assert.equal(f.values(c).length,3)
      assert.ok(f.prompt(d).includes('#'+c[2]))
      assert.ok(f.css(d).includes('#'+c[2]))
    }
    for(const m of d.materials)assert.match(f.texture(m),/^<svg.+<\/svg>$/)
    for(const t of f.types(d))assert.ok(f.typography(d).includes(t.name))
  }
})
for(const d of editions)test(d.title+' portable files, embedded examples and ZIP checksums',async()=>{
  for(const kind of ['website','control']){
    const html=await ex.standalone(d,kind)
    assert.ok(html.includes('data:font/woff2'))
    assert.ok(!html.includes('/stash/'))
    if(kind==='website')assert.ok(html.includes('data:image/webp'))
    new vm.Script(html.split('<script>')[1].split('</script>')[0])
  }
  const file=await f.pack(d)
  execFileSync('python3',['-c',`
import io,sys,zipfile,json,re,xml.etree.ElementTree as ET
with zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())) as z:
 assert z.testzip() is None
 assert len(z.namelist())>=26
 for name in z.namelist():
  if name.endswith('.svg'): ET.fromstring(z.read(name))
  if name.endswith('.woff2'): assert z.read(name)[:4]==b'wOF2'
  if name.endswith('.webp'): assert z.read(name)[8:12]==b'WEBP'
  if name.endswith('.wav'): assert z.read(name)[8:12]==b'WAVE'
 for name in ['website.html','control.html','style.css']:
  raw=z.read(name).decode()
  assert '/stash/' not in raw
  for f in re.findall(r'["\\x27](?:\\./)?([a-z0-9-]+\\.(?:woff2|webp))["\\x27]',raw):
   assert f in z.namelist(),f
 assert len(json.loads(z.read('tokens.json'))['type'])==3
`],{input:Buffer.from(await file.arrayBuffer())})
})
