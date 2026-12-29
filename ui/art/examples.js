// These examples have no runtime dependencies on the desk. Relative URLs make the pack portable.
const artExamples = (() => {
  const f=artFiles
  const variant={
    'dead-frequency':[1,3,5],municipal:[1,4,5],'last-train':[2,5,4],'quiet-garden':[3,4,6],
    'county-fair':[2,3,5],'concrete-rain':[2,3,5],'carbon-copy':[1,2,3],'terminal-zero':[2,3,5]
  }
  function page(d,kind,local=false){
    const [brand,title,intro,chapters,,,label,unit,stops]=d.work
    const images=variant[d.id].map(n=>local?n+'.webp':f.url(d,n+'.webp'))
    const face=f.types(d).map(t=>`@font-face{font-family:"${t.name}";font-weight:${t.weight};src:url("${local?f.token(t.name):f.font(t.name)}.woff2")}`).join('')
    const site=kind==='website'
    const choices=(site?chapters:stops).split('|')
    const content=site?`<main><article><strong>${brand}</strong><h1>${title}</h1><p>${intro}</p><nav>${choices.map((s,i)=>`<button aria-pressed="${!i}">${s}</button>`).join('')}</nav></article><figure><img alt="${choices[0]}" src="${images[0]}"><figcaption>${choices[0]}</figcaption></figure></main>`:
      `<section><label for="level">${label}</label><output for="level">${choices[0]} <small>${unit}</small></output><div><button aria-label="Previous" disabled>−</button><input id="level" type="range" min="0" max="${choices.length-1}" value="0"><button aria-label="Next">+</button></div></section>`
    const styles={
      'dead-frequency':'main{background:linear-gradient(90deg,#071615 5%,transparent),url("COVER") center/cover}figure{border:9px solid #283b37;box-shadow:0 12px 24px #0007}img{filter:sepia(.28)}section{border-top:10px solid var(--action)}output{font-family:monospace}',
      municipal:'main{border-top:5vw solid var(--action)}nav button{border-bottom:2px solid}nav button::before{content:"";display:inline-block;width:12px;height:12px;border:4px solid;margin-right:8px;border-radius:50%}img{filter:grayscale(1)}section{border-left:16px solid var(--action)}',
      'last-train':'main{position:relative;background:black}article{z-index:1}figure{position:absolute;inset:0}img{height:100%;opacity:.55}figcaption{position:absolute;bottom:4%;right:4%}section{border-bottom:1px solid var(--action)}',
      'quiet-garden':'main{grid-template-columns:5fr 4fr}figure{order:-1;margin:7%}img{border-radius:50% 50% 0 0}section{background:transparent;border-block:1px solid}',
      'county-fair':'main{background:url("COVER") center/cover}article,section{background:var(--ground);padding:4vw;box-shadow:0 0 0 4px var(--action),0 0 0 9px var(--surface)}img{image-rendering:pixelated;border:6px solid var(--text)}figcaption{background:var(--ground);padding:10px}',
      'concrete-rain':'main{grid-template-columns:3fr 5fr;padding:0}article{padding-left:4vw}img{aspect-ratio:4/3}figcaption{background:var(--action);color:black;padding:8px}section{border-top:6px dashed var(--action)}',
      'carbon-copy':'figure{transform:rotate(-5deg);box-shadow:10px 12px var(--action);background:var(--ground)}article{z-index:1}h1{text-transform:uppercase;background:var(--text);color:var(--ground);padding:.1em}section{border:3px solid;box-shadow:7px 7px var(--action)}',
      'terminal-zero':'main,section{background-image:linear-gradient(#4b7d6026 1px,transparent 1px),linear-gradient(90deg,#4b7d6026 1px,transparent 1px);background-size:24px 24px}figure,section{border:1px solid var(--action)}strong::before{content:"> "}nav{font-family:monospace}'
    }
    return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${site?brand:label}</title>
<style>${face}${f.colors(d)}
*{box-sizing:border-box}body{margin:0;background:var(--ground);color:var(--text);font:clamp(15px,1.8vw,24px)/1.5 "${d.faces[1]}",sans-serif;display:grid;place-items:center;min-height:100svh}
main{width:100%;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:4vw;padding:5vw;min-height:100svh}article,figure{min-width:0}figure{margin:0}img{width:100%;aspect-ratio:1;object-fit:cover;display:block}
h1,output{font:${f.types(d)[0].weight} clamp(38px,7vw,136px)/.98 "${d.faces[0]}";letter-spacing:${d.tracking}em;margin:4vw 0 2vw;overflow-wrap:anywhere}
figcaption,strong,label,small{font:16px/1.45 "${d.faces[2]}";display:block}figcaption{padding:10px 0}nav{display:grid;text-align:left}button{background:transparent;color:inherit;border:0;text-align:inherit;font:inherit;min-height:44px;padding:6px 0;cursor:pointer}
nav button[aria-pressed=true]{text-decoration:underline;text-underline-offset:6px;font-weight:bold}nav button[aria-pressed=true]::after{content:"  ↗"}button:hover{opacity:.78}
section{background:var(--surface);padding:clamp(16px,4vw,48px);width:min(84vw,550px)}output{display:block;font-size:clamp(42px,10vw,92px)}div{display:flex;align-items:center;gap:10px}div button{width:44px;font-size:26px;text-align:center}button:disabled{opacity:.35}input{accent-color:var(--action);flex:1;min-width:0}
${styles[d.id].replace('COVER',local?'cover.webp':f.url(d,'cover.webp'))}
@media(max-width:540px){main{grid-template-columns:1fr;gap:20px;padding:8vw}figure{order:0;margin:0}h1{font-size:11vw}}
</style>${content}<script>
const labels=${JSON.stringify(choices)}, buttons=[...document.querySelectorAll('button')]
${site?`const pictures=${JSON.stringify(images)}
buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
  const img=document.querySelector('img')
  img.src=pictures[i];img.alt=labels[i]
  document.querySelector('figcaption').textContent=labels[i]
})`:`const level=document.querySelector('input'), out=document.querySelector('output')
function sync(){
 const i=level.valueAsNumber
 buttons[0].disabled=!i;buttons[1].disabled=i===labels.length-1
 out.firstChild.nodeValue=labels[i]+' '
 level.setAttribute('aria-valuetext',out.textContent)
}
level.oninput=sync
buttons.forEach((b,i)=>b.onclick=()=>{level.valueAsNumber+=i?1:-1;sync()})
sync()`}
</script></html>`
  }
  function data(blob){
    return new Promise((resolve,reject)=>{
      const r=new FileReader()
      r.onload=()=>resolve(r.result)
      r.onerror=reject
      r.readAsDataURL(blob)
    })
  }
  async function poster(d){
    const [bg,,ink,mark]=d.colors.map(c=>'#'+c[2])
    const [img,face]=await Promise.all([f.url(d,variant[d.id][0]+'.webp'),f.font(d.faces[0])+'.woff2'].map(async p=>data(await f.fetchFile(p))))
    const [a,...b]=d.work[4].toUpperCase().split(' ')
    const scene=(x,y,w,h)=>`<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" href="${img}"/>`
    const title=(x,y,w,h,color=ink)=>[a,b.join(' ')].map((t,i)=>`<text x="${x}" y="${y+i*h}" fill="${color}" font-size="${h}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</text>`).join('')
    const print={
      'dead-frequency':()=>scene(0,0,900,760)+title(42,925,816,170,mark),
      municipal:()=>scene(414,0,486,1150)+'<rect y="400" width="900" height="390" fill="'+mark+'"/>'+title(36,559,814,177),
      'last-train':()=>scene(0,280,900,866)+title(48,112,555,114),
      'quiet-garden':()=>scene(212,390,630,630)+title(78,170,560,141),
      'county-fair':()=>scene(42,342,816,768)+title(84,159,732,150,mark),
      'concrete-rain':()=>scene(0,0,900,1110)+'<rect width="900" height="455" fill="#111" opacity=".85"/>'+title(27,213,846,202,mark),
      'carbon-copy':()=>scene(0,339,900,801)+'<g transform="rotate(-6 450 340)"><rect x="-25" y="90" width="950" height="340" fill="'+mark+'"/>'+title(40,247,820,150,bg)+'</g>',
      'terminal-zero':()=>scene(105,80,690,690)+title(46,910,806,135,mark)
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200"><title>${d.work[4]}</title><style>@font-face{font-family:Poster;src:url("${face}")}text{font-family:Poster,sans-serif}</style><rect width="900" height="1200" fill="${bg}"/>${print[d.id]()}<text x="45" y="1169" fill="${ink}" style="font:30px monospace">${d.work[5]}</text></svg>`
  }
  function wire(d,mobile=false){
    const cols=mobile?4:d.grid, w=mobile?320:800, h=mobile?520:400, gap=mobile?8:16
    const step=(w-48+gap)/cols
    const rect=(x,y,width,height,color,opacity=1)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}" opacity="${opacity}"/>`
    const split=Math.round(cols*(d.id==='municipal'?.25:d.id==='quiet-garden'?.33:.4))
    const a=mobile?w-48:step*split-gap
    let result=rect(0,0,w,h,'#eeeae0')
    for(let i=0;i<cols;i++)result+=rect(24+i*step,16,step-gap,h-32,'#c8c1b4',.48)
    const bottom=d.id==='quiet-garden'&&mobile
    const y=mobile?(bottom?320:28):d.id==='last-train'?190:66
    result+=rect(24,y,a,42,'#202120')+rect(24,y+50,.66*a,42,'#202120')
    for(let i=0;i<3;i++)result+=rect(24,y+110+i*13,a*.85,5,'#666')
    result+=rect(mobile?24:24+step*split,mobile?(bottom?24:208):28,mobile?w-48:step*(cols-split)-gap,mobile?254:282,'#'+d.colors[3][2],.85)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${result}${rect(24,h-40,w-48,12,'#222')}</svg>`
  }
  async function standalone(d,kind){
    let html=page(d,kind,true)
    for(const t of f.types(d)){
      const base=f.font(t.name)
      const [file,license]=await Promise.all([f.fetchFile(base+'.woff2').then(data),f.fetchFile(base+'.txt').then(r=>r.text())])
      html=html.replace(f.token(t.name)+'.woff2',file)+'\n<!-- '+license.replaceAll('--','—')+' -->'
    }
    if(d.faces.includes('Smokum'))html+='\n<!-- '+await (await f.fetchFile('/stash/art/Apache-2.0.txt')).text()+' -->'
    if(kind==='website'){
      for(const n of [...variant[d.id],'cover']){
        const name=n+'.webp'
        if(html.includes(name))html=html.replaceAll(name,await data(await f.fetchFile(f.url(d,name))))
      }
    }
    return html
  }
  return {page,poster,wire,standalone}
})()
