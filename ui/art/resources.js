// Local resources shared by the live specimens and the portable editions.
const artFiles = (() => {
  const url = (d,file) => '/stash/art/'+d.id+'/'+file
  const sound = d => '/api/files/'+d.motion[2].toLowerCase().replaceAll(' ','-')+'/preview'
  const font = name => name==='Inter'?'/fonts/inter':'/stash/fonts/'+name.toLowerCase().replaceAll(' ','')
  const token = s => s.toLowerCase().replaceAll(' ','-')
  const roles = ['display','body','detail']
  const hex = color => '#'+color[2]
  function values(color){
    const rgb=color[2].match(/../g).map(v=>parseInt(v,16))
    const [r,g,b]=rgb.map(n=>n/255), high=Math.max(r,g,b), low=Math.min(r,g,b)
    const range=high-low, l=(high+low)/2
    const h=!range?0:high===r?(g-b)/range:high===g?(b-r)/range+2:(r-g)/range+4
    const s=range?range/(1-Math.abs(2*l-1)):0
    return [hex(color),'rgb('+rgb.join(' ')+')','hsl('+Math.round((h*60+360)%360)+' '+Math.round(s*100)+'% '+Math.round(l*100)+'%)']
  }
  function types(d){
    return d.faces.map((name,i)=>({
      name, role:roles[i], weight:name==='Inter'?400:curatedFonts.find(f=>f.name===name)?.weight || 400,
      desktop:d.sizes[2*i], mobile:d.sizes[2*i+1],
      tracking:[d.tracking,0,.04][i], leading:[.97,1.56,1.3][i]
    }))
  }
  const colors = d => ':root {\n'+d.colors.map(c=>'  --'+token(c[1])+': '+hex(c)+';').join('\n')+'\n}'
  function typography(d){
    return types(d).map(t=>'@font-face { font-family: "'+t.name+'"; src: url("./'+token(t.name)+'.woff2") format("woff2"); font-weight: '+t.weight+'; font-display: swap; }\n.'+t.role+' { font: '+t.weight+' '+t.desktop+'px/'+t.leading+' "'+t.name+'", sans-serif; letter-spacing: '+t.tracking+'em; }\n@media(max-width: 700px) { .'+t.role+' { font-size: '+t.mobile+'px; } }').join('\n')
  }
  const positions = {
    Iris:'clip-path:inset(0 47%)',Route:'clip-path:inset(0 100% 0 0)',Dissolve:'opacity:0',
    Settle:'transform:translateY(-10%);opacity:.15',Steps:'transform:translateY(30%)',
    Slide:'transform:translateX(-45%);opacity:.25',Stamp:'transform:scale(1.18);opacity:0',
    Sweep:'clip-path:inset(0 0 100%)'
  }
  const easing = d => d.motion[0]==='Steps'?'steps(4, end)':'cubic-bezier(.22, 1, .36, 1)'
  const motion = d => '@media (prefers-reduced-motion: no-preference) {\n  .reveal { animation: '+d.id+' '+d.motion[1]+'ms '+easing(d)+' both; }\n  @keyframes '+d.id+' { from { '+positions[d.motion[0]]+' } }\n}'
  const layout = d => '.composition { display: grid; grid-template-columns: repeat('+d.grid+', minmax(0, 1fr)); gap: '+2*d.unit+'px; padding: '+d.unit*4+'px; }\n@media(max-width:700px) { .composition { grid-template-columns: repeat(4,minmax(0,1fr)); gap: '+d.unit+'px; padding: '+d.unit*2+'px; } }'
  const tokens = d => ({
    name:d.title, colors:Object.fromEntries(d.colors.map(c=>[token(c[1]),{name:c[0],value:hex(c),percent:c[3]}])),
    type:types(d), grid:{columns:d.grid,mobile:4,unit:d.unit}, motion:{duration:d.motion[1],easing:easing(d)}
  })
  const css = d => [colors,typography,layout,motion].map(f=>f(d)).join('\n\n')
  const prompt = d => [
    'Design a responsive project for '+d.use.toLowerCase()+' in the visual language of '+d.title+'. '+d.direction,
    'Set a distinctly '+d.mood.toLowerCase()+' atmosphere. Work from these visual cues — '+d.traits.join(', ').toLowerCase()+'.',
    'Use '+d.colors.map(c=>c[0]+' '+hex(c)+' for '+c[1].toLowerCase()+' ('+c[3]+'%)').join(', ')+'.',
    'Typeset '+types(d).map(t=>t.role+' in '+t.name+' '+t.weight+', '+t.desktop+'px desktop / '+t.mobile+'px mobile, '+t.tracking+'em tracking, '+t.leading+' leading').join('. ')+'. '+d.typeNote,
    'Use '+d.grid+' columns with a '+d.unit+'px unit and two-unit gutters. '+d.align+' At 700px switch to four columns. '+d.mobile,
    'Build the surface with '+d.materials.join(', ')+'. Mask textures away from controls and reading text. '+d.motion[3]+' Time the '+d.motion[0].toLowerCase()+' at '+d.motion[1]+'ms using '+easing(d)+'. Respond to touch and keyboard. Skip transitions for reduced motion. Keep '+d.motion[2]+' muted until enabled.',
    d.avoid+' Exclude decorative badges, dashboard cards, glowing gradients and invented technical readouts. Include a working interaction and a visible focus state.'
  ].join('\n\n')

  // Small repeatable transparent patterns. No bitmap dependencies or external SVG references.
  function texture(name){
    let seed=31
    const random=()=> (seed=seed*16807%2147483647)/2147483647
    const n=v=>Math.round(random()*v*10)/10
    const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('')
    const path=(p,w=1,c='black')=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" d="'+p+'"/>'
    const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
    const speck=(amount,size)=>repeat(amount,()=>circle(n(256),n(256),.25+n(size),random()<.5?'white':'black'))
    const pattern={
      enamel:()=>speck(380,.8)+repeat(18,()=>path('M'+n(256)+' '+n(256)+'l'+n(19)+' -3',.65,'white')),
      grain:()=>speck(3200,.45), concrete:()=>speck(830,1.3)+speck(26,3),
      asphalt:()=>speck(1950,1.65), toner:()=>speck(650,.7)+repeat(42,()=>path('M0 '+n(256)+'h'+n(256),n(.95))),
      dots:()=>repeat(32,i=>repeat(32,j=>circle(i*8+2+j%2*4,j*8+3,1.9,'black'))),
      rain:()=>repeat(78,()=>{const x=n(256),y=n(256);return circle(x,y,1+n(2),'#1118')+path('M'+x+' '+y+'l3 -'+n(18),.8,'#fffc')}),
      fibers:()=>repeat(550,()=>path('M'+n(256)+' '+n(256)+'q2 1 '+(n(18)-9)+' '+(n(18)-9),.55,'#513924')),
      timber:()=>repeat(78,()=>path('M0 '+n(256)+'q64 '+n(6)+' 128 0t128 0',n(1.7),'#421909')),
      grid:()=>repeat(8,i=>path('M0 '+(i*32+.5)+'h256M'+(i*32+.5)+' 0v256',1,'#818981')),
      linen:()=>repeat(64,i=>path('M0 '+(i*4)+'h256M'+(i*4)+' 0v256',1,'#745337')),
      scan:()=>repeat(64,i=>path('M0 '+(i*4+1)+'h256',2)),
      blinds:()=>repeat(10,i=>path('M-32 '+(i*32)+'l320 -40',15)),
      checks:()=>repeat(8,i=>path('M0 '+(i*32+8)+'h256M'+(i*32+8)+' 0v256',16,'#bf342699')),
      pixels:()=>repeat(260,()=>'<rect width="4" height="4" x="'+4*Math.floor(random()*64)+'" y="'+4*Math.floor(random()*64)+'" fill="white"/>')
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">'+pattern[name]()+'</svg>'
  }
  const rights='Aftertaste · Art Direction\n\nIllustrations, photographic studies and book art generated with OpenAI image generation for this archive. They are illustrative, not documentary records. No outside photos are included. Use in your own projects subject to applicable rights. Generated images may not be unique.\n\nOriginal SVG patterns, layouts, copy and examples made for this archive. Fonts retain their accompanying license notices (SIL OFL, Apache 2.0 for Smokum). Sound source credits and edits are listed in sound-credits.txt. Linked stash items remain in the stash under their respective terms.'
  function save(name,content,type='text/plain'){
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([content],{type}))
    link.download=name
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  }
  async function fetchFile(path){
    const r=await fetch(path)
    if(r.status===401)location.replace('/')
    if(!r.ok)throw Error('Unavailable file: '+path)
    return r.blob()
  }
  // ZIP STORE. Images, audio and fonts are already encoded. Build on demand, after sign-in.
  async function zip(files){
    const table=Uint32Array.from({length:256},(_,v)=>{
      for(let i=0;i<8;i++)v=(v>>>1)^((v&1)?0xedb88320:0)
      return v
    })
    const entries=[],index=[]
    let offset=0, total=0
    function header(size,magic){
      const v=new DataView(new ArrayBuffer(size))
      v.setUint32(0,magic,true)
      return v
    }
    for(const [key,data] of Object.entries(files)){
      const name=new TextEncoder().encode(key), bytes=new Uint8Array(await new Blob([data]).arrayBuffer())
      let crc=-1
      for(const byte of bytes)crc=(crc>>>8)^table[(crc^byte)&255]
      const local=header(30,0x04034b50), central=header(46,0x02014b50)
      local.setUint16(4,20,true)
      local.setUint16(6,2048,true)
      local.setUint16(12,33,true)
      local.setUint32(14,~crc,true)
      local.setUint32(18,bytes.length,true)
      local.setUint32(22,bytes.length,true)
      local.setUint16(26,name.length,true)
      central.setUint16(4,20,true)
      new Uint8Array(central.buffer,6,26).set(new Uint8Array(local.buffer,4))
      central.setUint32(42,offset,true)
      entries.push(local,name,bytes)
      index.push(central,name)
      offset+=30+name.length+bytes.length
      total+=46+name.length
    }
    const end=header(22,0x06054b50)
    end.setUint16(8,index.length/2,true)
    end.setUint16(10,index.length/2,true)
    end.setUint32(12,total,true)
    end.setUint32(16,offset,true)
    return new Blob([...entries,...index,end],{type:'application/zip'})
  }
  async function pack(d){
    const files={
      'README.txt':[d.title,d.line,d.direction,d.traits.join(' • '),d.use,d.avoid,d.typeNote,d.align,d.mobile,d.motion[3],...d.refs.map((r,i)=>(i+1)+'. '+r),'Open website.html and control.html in your browser. Keep assets beside the HTML and CSS.',rights].join('\n\n'),
      'tokens.json':JSON.stringify(tokens(d),null,2),'style.css':css(d),'prompt.txt':prompt(d),
      'website.html':artExamples.page(d,'website',true),'control.html':artExamples.page(d,'control',true),
      'poster.svg':await artExamples.poster(d),'wireframe.svg':artExamples.wire(d),
      'mobile.svg':artExamples.wire(d,true)
    }
    const paths={'sound-credits.txt':'/stash/art/sound-credits.txt',[token(d.motion[2])+'.wav']:sound(d)}
    if(d.faces.includes('Smokum'))paths['Apache-2.0.txt']='/stash/art/Apache-2.0.txt'
    for(const name of ['cover','spine','book',1,2,3,4,5,6])paths[name+'.webp']=url(d,name+'.webp')
    for(const name of d.faces)for(const ext of ['.woff2','.txt'])paths[token(name)+ext]=font(name)+ext
    for(const m of d.materials)files[m+'.svg']=texture(m)
    await Promise.all(Object.entries(paths).map(async([key,path])=>{files[key]=await fetchFile(path)}))
    return zip(files)
  }
  return {url,font,types,token,sound,save,values,colors,typography,layout,motion,easing,tokens,css,prompt,texture,pack,zip,rights,fetchFile}
})()
