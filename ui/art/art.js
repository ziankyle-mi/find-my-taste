const art = (() => {
  const root=document.getElementById('direction'), viewer=document.getElementById('art-view')
  const f=artFiles, ex=artExamples
  const find=id=>editions.find(d=>d.id===id)
  const num=n=>String(n).padStart(2,'0')
  const active=()=>!root.hidden
  const folder=()=>document.querySelector('[data-folder="Art Direction"]')
  const q=s=>root.querySelector(s)
  const tabs=['Moodboard','Color','Type','Materials','Layout','Motion & sound','Examples','Prompt']
  const ico=name=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${{
    back:'M20 12H3m7-7-7 7 7 7',next:'M4 12h17m-7-7 7 7-7 7',open:'M4 20 20 4M5 4h15v15',
    heart:'M12 21 3 12C-3 5 7 -1 12 6 17 -1 27 5 21 12Z',download:'M12 2v13m-6-6 6 6 6-6M3 15v6h18v-6',
    mute:'M3 9h4l6-5v16l-6-5H3zM17 9l5 6m0-6-5 6',audio:'M3 9h4l6-5v16l-6-5H3zM17 8q4 4 0 8M20 5q6 7 0 14',
    expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',close:'M4 4l16 16M4 20 20 4',down:'M5 9l7 7 7-7'
  }[name]}"/></svg>`
  const link=(href,name,filename='')=>`<a href="${href}" download="${filename}">${name} ${ico('download')}</a>`
  const btn=(action,text,extra='')=>`<button type="button" data-do="${action}" ${extra}>${text}</button>`
  const toggle=v=>'aria-pressed="'+v+'"'
  const copy=(action,text)=>btn('copy:'+action,text,'aria-live="polite"')
  let selected=editions[0], current=null, visible=editions, tab=0, slide=0, soundOn=false, audio
  const filters={mood:'',style:'',favorites:false,query:''}
  const key='aftertaste.shelf.v1'
  let saved
  try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{saved=new Set()}
  const matches=(d,s)=>s.toLowerCase().trim().split(/\s+/).every(word=>JSON.stringify(Object.values(d)).toLowerCase().includes(word))
  function results(list,term){
    for(const d of editions.filter(d=>matches(d,term))){
      const a=document.createElement('a')
      a.href='#art-direction/'+d.id
      a.innerHTML=d.title+'<small>Art Direction ↗</small>'
      list.append(a)
    }
  }
  function clear(){
    audio?.pause()
    audio=null
    soundOn=false
    if(viewer.open)viewer.close()
    viewer.replaceChildren()
    root.replaceChildren()
    root.hidden=true
    current=null
  }
  function leave(){
    if(!active())return
    clear()
    if(location.hash.startsWith('#art-direction'))history.replaceState(null,'',location.pathname+location.search)
  }
  function route(){
    const [hash,id]=location.hash.split('/')
    if(hash!=='#art-direction'){
      if(active()&&!hash)home()
      return false
    }
    markFolder(folder())
    browse('Art Direction')
    return true
  }
  function enter(){
    const d=find(location.hash.split('/')[1])
    if(!location.hash.startsWith('#art-direction'))history.replaceState(null,'','#art-direction')
    if(d)open(d)
    else shelf()
  }
  function go(d){
    const hash='#art-direction'+(d?'/'+d.id:'')
    if(location.hash!==hash)history[d?'pushState':'replaceState'](null,'',hash)
    if(d)open(d)
    else shelf()
  }
  function reset(){
    Object.assign(filters,{style:'',mood:'',favorites:false,query:''})
    shelf()
  }
  function search(){
    if(current)go()
    const el=q('input[type=search]')
    el.hidden=false
    el.focus()
    el.select()
  }
  function select(field,label){
    const choices=[...new Set(editions.map(d=>d[field]))]
    return `<label>${filters[field]||label}${ico('down')}<select aria-label="${label}" data-filter="${field}"><option value="">All ${label.toLowerCase()}s</option>${choices.map(s=>`<option ${filters[field]===s?'selected':''}>${s}</option>`).join('')}</select></label>`
  }
  function shelf(){
    clear()
    root.hidden=false
    root.removeAttribute('style')
    root.className='ad-shelf'
    root.innerHTML=`${btn('home',ico('back')+'Folders')}
      <div class="ad-heading"><h1>Art Direction</h1><div class="ad-filters">
      ${select('style','Aesthetic')}${select('mood','Mood')}${btn('favorites',ico('heart')+'Favorites',toggle(filters.favorites))}</div></div>
      <input type="search" placeholder="Find a collection, font or color" aria-label="Search collections" hidden>
      <div class="ad-rack" aria-label="Books"></div><div class="ad-caption"></div>`
    const input=q('input')
    input.value=filters.query
    input.hidden=!filters.query
    input.oninput=()=>{filters.query=input.value;books()}
    for(const el of root.querySelectorAll('select'))el.onchange=()=>{
      filters[el.dataset.filter]=el.value
      el.parentElement.firstChild.textContent=el.value||el.getAttribute('aria-label')
      books()
    }
    books()
    window.scrollTo(0,0)
    q('[data-do=home]').focus({preventScroll:true})
  }
  function books(){
    visible=editions.filter(d=>(!filters.style||d.style===filters.style)&&(!filters.mood||d.mood===filters.mood)&&(!filters.favorites||saved.has(d.id))&&matches(d,filters.query))
    const rack=q('.ad-rack')
    q('.ad-caption').replaceChildren()
    if(!visible.length){
      rack.innerHTML=`<div role="status">${filters.favorites&&!saved.size?'Save a collection to put it here.':'No matching collections.'} ${btn('reset','Clear filters')}</div>`
      return
    }
    if(!visible.includes(selected))selected=visible[0]
    rack.innerHTML=visible.map(d=>btn('book:'+d.id,`<img decoding="async" src="${f.url(d,'spine.webp')}" alt=""><img decoding="async" src="${f.url(d,'book.webp')}" alt="">`,'class="ad-book" aria-label="'+d.title+'"')).join('')
    choose(selected)
  }
  function choose(d,focus=false){
    selected=d
    const rack=q('.ad-rack')
    const i=visible.indexOf(d)
    const old=[...rack.children].map(el=>el.getBoundingClientRect())
    for(const [j,el] of [...rack.children].entries()){
      el.setAttribute('aria-pressed',j===i)
      el.tabIndex=j===i?0:-1
    }
    const el=rack.children[i]
    if(focus)el.focus({preventScroll:true})
    if(focus && !reducedMotion.matches && rack.scrollWidth<=rack.clientWidth){
      for(const [j,book] of [...rack.children].entries()){
        const dx=old[j].left-book.getBoundingClientRect().left
        if(dx)book.animate([{transform:'translateX('+dx+'px)'},{transform:'none'}],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'})
      }
    }
    rack.scrollLeft=el.offsetLeft-(rack.clientWidth-el.offsetWidth)/2
    const arrows=visible.length>1
    q('.ad-caption').innerHTML=`${arrows?btn('prev',ico('back'),'aria-label="Previous book"'):''}<span aria-live="polite">${num(i+1)} / ${num(visible.length)}<span class="ad-sr"> ${d.title}</span></span>${arrows?btn('next',ico('next'),'aria-label="Next book"'):''}<i></i>${btn('open','Open collection '+ico('open'))}`
  }
  function move(by){
    if(visible.length)choose(visible[(visible.indexOf(selected)+by+visible.length)%visible.length],true)
  }
  function open(d){
    clear()
    current=selected=d
    root.hidden=false
    root.className='ad-inside '+d.id
    const [bg,panel,ink,accent,signal]=d.colors.map(c=>'#'+c[2])
    const [display,body,detail]=f.types(d)
    root.style.cssText=`--ground:${bg};--panel:${panel};--type:${ink};--accent:${accent};--signal:${signal};--display:"${display.name}";--weight:${display.weight};--tracking:${display.tracking}em;--reading:"${body.name}";--detail:"${detail.name}"`
    root.innerHTML=`<div class="ad-tools">${btn('back',ico('back')+'Art Direction')}
      ${btn('save',ico('heart')+'<span>'+(saved.has(d.id)?'Saved':'Save')+'</span>',toggle(saved.has(d.id))+' aria-label="Save collection"')}
      ${btn('sound',ico('mute'),'aria-label="Sound" aria-pressed="false"')}
      ${btn('pack',ico('download')+'<span>Download pack</span>','aria-label="Download pack" aria-live="polite"')}</div>
      <div class="ad-cover"><img alt="" width="2172" height="724" fetchpriority="high" src="${f.url(d,'cover.webp')}">
      <div><h1>${d.title.replace(' ',' <br>')}</h1><p>${d.line}</p></div>
      ${btn('show:0',ico('expand'),'aria-label="Fullscreen artwork"')}</div>
      <div class="ad-tabs" role="tablist" aria-label="Collection chapters">${tabs.map((label,i)=>btn('tab:'+i,label,'role="tab" id="ad-tab-'+i+'" aria-controls="ad-panel"')).join('')}</div>
      <div role="tabpanel" id="ad-panel" tabindex="0"></div>
      <div class="ad-links"><div><h3>From your stash</h3>${d.links.map(id=>{
        const item=items.find(i=>i.id===id)
        const name=item?.title||item?.name.replace(/\.[^.]+$/,'')||id
        return link(item?.assetFile||'/api/files/'+id,name)
      }).join('')}</div>
      <div><h3>Related collections</h3>${d.related.map(id=>btn('open:'+id,find(id).title+ico('open'))).join('')}</div></div>
      <details class="ad-credits"><summary>Sources & usage</summary>${f.rights} <a href="/stash/art/sound-credits.txt" download>Sound credits ↓</a></details>`
    chapter(0)
    q('[data-do=back]').focus({preventScroll:true})
    window.scrollTo(0,0)
  }
  function preview(index){
    const d=current
    slide=(index+8)%8
    const file=slide===7?'book.webp':slide?slide+'.webp':'cover.webp'
    const label=slide===7?d.title+' · Book cover':slide?d.refs[slide-1]:d.title
    const src=f.url(d,file)
    viewer.innerHTML=`<div>${btn('vprev',ico('back'),'aria-label="Previous artwork"')}${slide+1} / 8 ${btn('vnext',ico('next'),'aria-label="Next artwork"')}${link(src,'Download',d.id+'-'+file)}${btn('close',ico('close'),'aria-label="Close"')}</div><button data-do="zoom" aria-label="Toggle full resolution"><img src="${src}" alt="${label}"></button><p>${label}</p>`
    if(!viewer.open)viewer.showModal()
    viewer.querySelector('[data-do=close]').focus()
  }
  function headline(title,tools=''){
    return `<div class="ad-head"><h2>${title}</h2>${tools}</div>`
  }
  function mood(d){
    return `<div class="ad-board">${d.refs.map((s,i)=>btn('show:'+(i+1),`<img loading="lazy" src="${f.url(d,(i+1)+'.webp')}" alt="${s}"><span>${s}</span>`)).join('')}</div>
    <div class="ad-page ad-notes"><div>${headline(d.mood)}<p>${d.direction}</p><p>${d.use}</p></div>
    <div><ol>${d.traits.map(s=>'<li>'+s+'</li>').join('')}</ol><p>${d.avoid}</p></div>
    ${btn('show:7','<img loading="lazy" alt="Book cover" src="'+f.url(d,'book.webp')+'">')}</div>`
  }
  function color(d){
    return headline('Color',copy('colors','Copy CSS')+copy('tokens','Copy tokens'))+
      `<div class="ad-sample"><b>${d.work[0]}</b><span>${d.work[2]}</span>${btn('cycle','Next study '+ico('next'))}</div>
      <div class="ad-stripe">${d.colors.map(c=>`<i style="flex:${c[3]};background:#${c[2]}"></i>`).join('')}</div>
      ${d.colors.map((c,i)=>`<div class="ad-color"><i style="background:#${c[2]}"></i><span>${c[0]} · ${c[1]}</span><strong>${c[3]}%</strong>${f.values(c).map((v,j)=>copy('value-'+i+'-'+j,v)).join('')}</div>`).join('')}`
  }
  function type(d){
    return headline('Typography',copy('type','Copy CSS'))+'<p>'+d.typeNote+'</p>'+
      f.types(d).map((t,i)=>`<div class="ad-spec"><div>${t.role} · ${link(f.font(t.name)+'.woff2',t.name,f.token(t.name)+'.woff2')} ${link(f.font(t.name)+'.txt','License')}</div>
      <small>Desktop ${t.desktop}px / Mobile ${t.mobile}px · Weight ${t.weight} · Tracking ${t.tracking}em · Leading ${t.leading}</small>
      <textarea rows="1" spellcheck="false" aria-label="Edit ${t.role} specimen" style="font:${t.weight} clamp(${t.mobile}px,${t.desktop/13}vw,${t.desktop}px)/${t.leading} '${t.name}';letter-spacing:${t.tracking}em">${[d.work[4],d.line,d.work[5]][i]}</textarea></div>`).join('')
  }
  function materials(d){
    return headline('Materials')+`<div class="ad-materials">${d.materials.map((m,i)=>`<div><div class="ad-tile" style="background-image:url('${f.url(d,(i+1)+'.webp')}')"><i style="background-image:url('data:image/svg+xml,${encodeURIComponent(f.texture(m))}');opacity:.35"></i></div>
    ${btn('svg:'+m,m+' '+ico('download'))}<label>Opacity <output>35%</output><input aria-label="${m} opacity" type="range" value="35"></label></div>`).join('')}</div>`
  }
  function layout(d){
    return headline('Composition',copy('layout','Copy grid CSS'))+
      `<div class="ad-wire">${[false,true].map(n=>`<div>${ex.wire(d,n)}${btn(n?'mobile':'desktop',(n?'Mobile · 4': 'Desktop · '+d.grid)+' columns '+ico('download'))}<p>${n?d.mobile:d.align}</p></div>`).join('')}</div><p>Work in multiples of ${d.unit}px. Use ${d.unit*2}px gutters and ${d.unit*4}px outside margins. Halve both below 700px.</p>`
  }
  function motion(d){
    return headline(d.motion[0],copy('motion','Copy CSS'))+`<style>${f.motion(d)}</style><div class="ad-motion"><img src="${f.url(d,'small.webp')}" alt="Motion study"></div><p>${d.motion[3]} ${d.motion[1]}ms · ${f.easing(d)}</p>${btn('play','Replay motion')} ${btn('listen','Play '+d.motion[2])} ${link(f.sound(d),'WAV',d.motion[2]+'.wav')}`
  }
  function examples(d){
    return headline('Applied work')+`<div class="ad-work">${['website','poster','control'].map(kind=>`<div>${btn('export:'+kind,({website:'Website · HTML',poster:'Poster · SVG',control:'Component · HTML'})[kind]+ico('download'))}${kind==='poster'?'<img alt="'+d.work[4]+'">':'<iframe title="'+kind+' example" sandbox="allow-scripts"></iframe>'}</div>`).join('')}</div>`
  }
  function chapter(i){
    tab=i
    audio?.pause()
    const d=current, panel=q('#ad-panel'), buttons=q('.ad-tabs').children
    for(const [j,b] of [...buttons].entries()){
      b.setAttribute('aria-selected',j===i)
      b.tabIndex=i===j?0:-1
    }
    panel.setAttribute('aria-labelledby',buttons[i].id)
    panel.className=i?'ad-page':''
    panel.innerHTML=[mood,color,type,materials,layout,motion,examples,
      d=>headline('Design prompt',copy('prompt','Copy prompt'))+'<p class="ad-prompt">'+f.prompt(d)+'</p>'][i](d)
    if(i===6){
      const frames=panel.querySelectorAll('iframe'), img=panel.querySelector('img')
      for(const [j,kind] of ['website','control'].entries()){
        ex.standalone(d,kind).then(html=>{if(frames[j].isConnected)frames[j].srcdoc=html})
          .catch(()=>{frames[j].srcdoc=ex.page(d,kind)})
      }
      ex.poster(d).then(svg=>img.src='data:image/svg+xml,'+encodeURIComponent(svg)).catch(()=>img.alt='Unable to load poster')
    }
    if(i===2)for(const el of panel.querySelectorAll('textarea')){
      el.oninput=()=>{el.style.height='auto';el.style.height=el.scrollHeight+3+'px'}
      el.oninput()
      document.fonts.ready.then(()=>{if(el.isConnected)el.oninput()})
    }
    if(i===3)for(const el of panel.querySelectorAll('input'))el.oninput=()=>{
      el.previousElementSibling.textContent=el.value+'%'
      el.closest('label').parentElement.querySelector('i').style.opacity=el.value/100
    }
  }

  function feedback(b,text){
    const previous=b.innerHTML
    b.textContent=text
    setTimeout(()=>{if(b.isConnected)b.innerHTML=previous},1500)
  }
  async function copyValue(d,arg,b){
    const [,row,col]=arg.split('-')
    const text=row!==undefined?f.values(d.colors[row])[col]:({
      colors:f.colors,type:f.typography,layout:f.layout,motion:f.motion,prompt:f.prompt,
      tokens:d=>JSON.stringify(f.tokens(d),null,2)
    })[arg](d)
    await navigator.clipboard.writeText(text)
    feedback(b,'Copied')
  }
  function setSound(state){
    soundOn=state
    const b=q('[data-do=sound]')
    b.setAttribute('aria-pressed',state)
    b.innerHTML=ico(state?'audio':'mute')
    if(!state)audio?.pause()
  }
  async function play(d){
    if(!soundOn)return
    audio??=new Audio(f.sound(d))
    audio.volume=.35
    audio.currentTime=0
    await audio.play()
  }
  async function action(event){
    const b=event.target.closest('[data-do]')
    if(!b)return
    const [name,arg]=b.dataset.do.split(':'), d=current
    try{
      switch(name){
        case 'home':home();break
        case 'back':go();break
        case 'open':go(find(arg)||selected);break
        case 'book':if(arg===selected.id)go(selected);else choose(find(arg),true);break
        case 'next':move(1);break
        case 'prev':move(-1);break
        case 'reset':reset();break
        case 'favorites':
          filters.favorites=!filters.favorites
          b.setAttribute('aria-pressed',filters.favorites)
          books()
          break
        case 'save':
          if(saved.has(d.id))saved.delete(d.id)
          else saved.add(d.id)
          b.setAttribute('aria-pressed',saved.has(d.id))
          b.querySelector('span').textContent=saved.has(d.id)?'Saved':'Save'
          try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{feedback(b,'Session only')}
          break
        case 'tab':
          chapter(+arg)
          if(q('.ad-tabs').getBoundingClientRect().top>innerHeight*.38||window.scrollY>0)q('.ad-tabs').scrollIntoView({block:'start'})
          break
        case 'show':preview(+arg);break
        case 'zoom':b.classList.toggle('native');break
        case 'close':viewer.close();break
        case 'vnext':preview(slide+1);break
        case 'vprev':preview(slide-1);break
        case 'copy':await copyValue(d,arg,b);break
        case 'cycle':{
          const index=(+b.value+1)%3
          b.value=index
          q('.ad-sample b').textContent=d.work[3].split('|')[index]
          q('.ad-sample span').textContent=d.refs[index]
          q('.ad-sample').style.backgroundColor=index%2?'var(--panel)':'var(--ground)'
          break
        }
        case 'play':{
          const img=q('.ad-motion img')
          img.classList.remove('reveal')
          void img.offsetWidth
          img.classList.add('reveal')
          img.src=img.src.endsWith('small.webp')?f.url(d,'cover.webp'):f.url(d,'small.webp')
          img.style.objectPosition=img.src.endsWith('small.webp')?'left':'right'
          await play(d)
          break
        }
        case 'listen':setSound(true);await play(d);break
        case 'sound':setSound(!soundOn);await play(d);break
        case 'svg':f.save(arg+'.svg',f.texture(arg),'image/svg+xml');break
        case 'mobile':case 'desktop':f.save(d.id+'-'+name+'.svg',ex.wire(d,name==='mobile'),'image/svg+xml');break
        case 'export':
          if(arg==='poster')f.save(d.id+'-poster.svg',await ex.poster(d),'image/svg+xml')
          else f.save(d.id+'-'+arg+'.html',await ex.standalone(d,arg),'text/html')
          break
        case 'pack':{
          const old=b.innerHTML
          b.disabled=true
          b.textContent='Packing…'
          try{const file=await f.pack(d);if(b.isConnected)f.save(d.id+'.zip',file,'application/zip')}
          finally{b.disabled=false;b.innerHTML=old}
          break
        }
      }
    }catch(error){
      console.error(error)
      feedback(b,'Retry')
    }
  }
  root.addEventListener('click',action)
  viewer.addEventListener('click',action)
  document.addEventListener('keydown',e=>{
    if(!active()||e.ctrlKey||e.metaKey||e.altKey||document.getElementById('import').open)return
    const by={ArrowLeft:-1,ArrowRight:1}[e.key]
    if(viewer.open){
      if(by){e.preventDefault();preview(slide+by)}
      return
    }
    if(e.key==='Escape'){
      if(e.target.type==='search'){
        e.preventDefault()
        filters.query=''
        shelf()
      }else if(current)go()
      else home()
      return
    }
    if(e.target.matches('input,textarea,select'))return
    if(e.key==='/'){e.preventDefault();search();return}
    if(!current&&by){e.preventDefault();move(by)}
    if(!current&&e.key==='Enter'&&e.target===root.ownerDocument.body&&visible.length)go(selected)
    if(current&&e.target.matches('[role=tab]')&&(by||['Home','End'].includes(e.key))){
      e.preventDefault()
      const i=by?(tab+by+tabs.length)%tabs.length:e.key==='Home'?0:tabs.length-1
      const b=q('#ad-tab-'+i)
      b.focus({preventScroll:true})
      b.scrollIntoView({block:'nearest',inline:'nearest'})
      b.click()
    }
  })
  return {active,enter,clear,leave,results,search,route}
})()
