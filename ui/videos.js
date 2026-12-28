// References only. The images come from YouTube, and playback stays on YouTube.
const videoReferences = [
  {
    id:'8aG57ISKVnI', channel:'NOWNESS', style:'Cinematic storytelling',
    title:'A portrait of Manila told through its urban lore, spirituality and basketball fandom',
    idea:'Build a portrait of your block around one sound. Carry a bouncing ball across cuts from the court to the street.'
  },
  {
    id:'I4lANeHB8cE', channel:'PlayStation', style:'Cinematic storytelling',
    title:'Disco Elysium - The Final Cut - Launch Trailer | PS5, PS4',
    idea:'Let a line of dialogue start over a still landscape. Wait until the last word to reveal who is speaking.'
  },
  {
    id:'PVGeM40dABA', channel:'Blender Studio', style:'Cinematic storytelling',
    title:'Coffee Run - Blender Open Movie',
    idea:'Keep a character moving in one direction while the background jumps through several years of memories.'
  },
  {
    id:'ojKBgKvnqvw', channel:'Vincent Urban', style:'Cinematic storytelling',
    title:'In Japan - 2015',
    idea:'Match a train door sliding open to a shop shutter rising. Use the movement to connect two neighborhoods.'
  },
  {
    id:'m8GuedsQnWQ', channel:'MUBI', style:'Cinematic storytelling',
    title:'IN THE MOOD FOR LOVE | Official Trailer | 20th Anniversary Restoration',
    idea:'Frame a conversation through a doorway. Cut to the empty hallway before either person answers.'
  },
  {
    id:'C_nJJHaNmnY', channel:'MAGNETFILM', style:'Cinematic storytelling',
    title:'The Present | A Short Film by Jacob Frey',
    idea:'Keep one detail outside the frame. Reveal it in a wider shot that changes how we read the first scene.'
  },
  {
    id:'vTEavxG04kg', channel:'Annapurna Interactive', style:'Cinematic storytelling',
    title:'WHAT REMAINS OF EDITH FINCH | Launch Trailer',
    idea:'Tell a family story through three objects in an empty room. Let each object lead into a different memory.'
  },
  {
    id:'qBjLW5_dGAM', channel:'PES', style:'Cinematic storytelling',
    title:'Western Spaghetti by PES | The FIRST Stop-Motion Cooking Film',
    idea:'Replace a kitchen ingredient with an everyday object of the same shape. Use a crisp sound to sell the swap.'
  },
  {
    id:'k1vCrsZ80M4', channel:'Marshall Curry Productions', style:'Cinematic storytelling',
    title:'The Neighbors\' Window - Oscar Winning Short Film',
    idea:'Return to the same window three times. Change the light, the people and finally the point of view.'
  },
  {
    id:'oieVN1CLOaw', channel:'Nothing', style:'Launch ads',
    title:'Phone (2): Come to the bright side',
    idea:'Build a phone reveal out of short flashes of one detail. Hold the full silhouette for the final shot.'
  },
  {
    id:'HdF3CnFvxg4', channel:'Panic', style:'Launch ads',
    title:'Say Hello to Playdate!!',
    idea:'Introduce a physical control with a close-up. Cut on the turn of the crank to show what happens in the game.'
  },
  {
    id:'ot7uXNQskhs', channel:'ConcernedApe', style:'Launch ads',
    title:'Stardew Valley Trailer',
    idea:'Show the same patch of land in different seasons. Keep the camera still so the player can spot the progress.'
  },
  {
    id:'xZJZJ7G0J8Y', channel:'Linear', style:'UI walkthroughs',
    title:'Introducing Linear Mobile',
    idea:'Demo a mobile inbox with one thumb. Cut on a swipe and keep the selected task in the same place.'
  },
  {
    id:'6Id4INKEwb8', channel:'Figma', style:'UI walkthroughs',
    title:'Figma Tutorial: Smart Animate and Drag Triggers',
    idea:'Show the finished gesture once, then slow it down to point out which layers move together.'
  },
  {
    id:'C4Q2ezioTUM', channel:'Notion', style:'UI walkthroughs',
    title:'Meet Notion Calendar',
    idea:'Follow one calendar event from invitation to reschedule. Keep its color consistent through every view.'
  },
  {
    id:'3FOzD4Sfgag', channel:'Every Frame a Painting', style:'Explainers',
    title:'Edgar Wright - How to Do Visual Comedy',
    idea:'Edit a routine task twice. Try one long take, then three close-ups with an exaggerated sound on each cut.'
  },
  {
    id:'5TbUxGZtwGI', channel:'Kurzgesagt – In a Nutshell', style:'Explainers',
    title:'Time: The History & Future of Everything – Remastered',
    idea:'Start with a familiar unit like a school day. Zoom out in steps until the viewer can picture a lifetime.'
  },
  {
    id:'yI4shGV1EsM', channel:'Vox', style:'Explainers',
    title:'How one typeface took over movie posters',
    idea:'Line up the same letter on several movie posters. Cut between them to make the typeface easy to recognize.'
  },
  {
    id:'7kAOvTFA5rs', channel:'Jollibee Studios', style:'Brand films',
    title:'Kwentong Jollibee Valentine’s Series 2017: Vow',
    idea:'Let the audience assume who a voice-over is addressing. Save the reverse angle for the emotional payoff.'
  },
  {
    id:'GbQomqb28os', channel:'NIKE JAPAN', style:'Brand films',
    title:'You Can’t Stop Us | Nike',
    idea:'Align two athletes on opposite sides of a split screen. Match their movement so one finishes the other’s gesture.'
  },
  {
    id:'z20CjCim8DM', channel:'Patagonia', style:'Brand films',
    title:'Worn Wear: a Film About the Stories We Wear | Presented by Patagonia',
    idea:'Open on a frayed cuff or a repair. Let the owner tell the story before showing the entire garment.'
  },
  {
    id:'ISYIEmQxs2M', channel:'Apple', style:'Launch ads',
    title:'Introducing Apple Creator Studio',
    idea:'Match a shape or color across two creative projects to cut from one app to the next.'
  },
  {
    id:'bg3iEHHTGtQ', channel:'Apple', style:'Launch ads',
    title:'The all-new MacBook Neo',
    idea:'Start tight on a material or an edge. Time the full product reveal to a strong beat.'
  },
  {
    id:'4SCjXcBeW1E', channel:'Google Workspace', style:'UI walkthroughs',
    title:'Introducing Google Vids',
    idea:'Follow one project from blank canvas to playback. Cut out the wait between clicks.'
  },
  {
    id:'SgmuplXU2iY', channel:'Zelios', style:'Launch ads',
    title:'Best SaaS Product Launch Ad Video | LangEase',
    idea:'Open on one frustrating task. Cut straight to the moment your app solves it.'
  },
  {
    id:'KNAGNQeu5J8', channel:'Innovid', style:'Launch ads',
    title:'Introducing NIVO AI with Innovid Agents',
    idea:'Give the product name its own beat. Follow it with one feature in action.'
  },
  {
    id:'fUFePz0A2bs', channel:'Claude', style:'Launch ads',
    title:'Introducing Explore',
    idea:'Try a quiet reveal. Let one interaction play out before adding the feature name.'
  },
  {
    id:'wwIt5ZvROrs', channel:'Zelios', style:'UI walkthroughs',
    title:'SaaS Demo Video Example for Fintech Companies',
    idea:'Zoom in on the number that changes. Hold the result long enough to read it.'
  },
  {
    id:'oh8AyMFU5S8', channel:'Google Gemini', style:'UI walkthroughs',
    title:'Build Interactive 3D Visualizers with Gemini 4 Hydrogen',
    idea:'Show the finished 3D view first. Cut back to the controls and match each move to its effect.'
  },
  {
    id:'mtPqxJBMXCQ', channel:'What a Story', style:'Explainers',
    title:'Explainer Video for Madison: AI Powered Digital Marketing Tool',
    idea:'Match each line of narration to one visual change. Cut when the idea changes.'
  },
  {
    id:'k1Y_dohjajA', channel:'Google Gemini', style:'Explainers',
    title:'Go From Idea to Finished Video with Gemini 4 Hydrogen',
    idea:'Cut from the brief to a rough draft to the final shot. Keep the same subject in frame.'
  },
  {
    id:'RRj07Hc3ikU', channel:'Claude', style:'Brand films',
    title:'A season on the farm with AI',
    idea:'Start wide to establish the place. Then cut to hands at work and let the natural sound carry over.'
  },
  {
    id:'oYTDHC3gqug', channel:'Claude', style:'Brand films',
    title:'Keep exploring. Keep discovering. Keep thinking.',
    idea:'Build a three-shot montage around a repeated phrase. Give the last shot an extra beat.'
  }
]

function videoStill(id,variant){
  const image = element('img','')
  image.alt = ''
  image.loading = 'lazy'
  image.referrerPolicy = 'no-referrer'
  image.onerror = () => image.replaceWith(element('span','Preview unavailable'))
  image.src = 'https://i.ytimg.com/vi/'+id+'/'+variant+'.jpg'
  return image
}

function videoCard(video){
  const card = element('div','')
  card.className = 'video-card'
  const link = element('a','')
  link.href = 'https://www.youtube.com/watch?v='+video.id
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.setAttribute('aria-label','Watch '+video.title+' by '+video.channel+' on YouTube (new tab)')
  const cover = element('div','')
  cover.className = 'video-cover'
  cover.append(videoStill(video.id,'hqdefault'))
  const meta = element('div','')
  meta.className = 'video-meta'
  meta.append(element('span',video.style+' / '+video.channel),element('span','YouTube ↗'))
  link.append(cover,meta,element('h3',video.title))
  const tip = element('p','')
  tip.append(element('strong','Try this  '),video.idea)
  const frames = element('details','')
  const toggle = element('summary','Snapshots')
  toggle.setAttribute('aria-label','Snapshots for '+video.title)
  frames.append(toggle)
  frames.ontoggle = () => {
    if(!frames.open || frames.childElementCount>1) return
    const strip = element('div','')
    strip.className = 'video-strip'
    for(const n of [1,2,3]) strip.append(videoStill(video.id,n))
    frames.append(strip)
  }
  card.append(link,tip,frames)
  return card
}

function renderVideos(list,term,videoTab){
  const matches = videoReferences.filter(video=>
    ['Templates Video YouTube',...Object.values(video)].join(' ').toLowerCase().includes(term))
  if(!matches.length) return
  const board = element('section','')
  board.className = 'video-references'
  const bar = element('div','')
  bar.className = 'video-bar'
  const title = element('h2','Video references')
  const count = element('span','')
  count.setAttribute('aria-live','polite')
  title.append(count)
  bar.append(title)
  const grid = element('div','')
  grid.className = 'video-grid'
  const cards = matches.map(videoCard)
  grid.append(...cards)
  function select(style){
    let visible = 0
    cards.forEach((card,i)=>{
      card.hidden = Boolean(style && matches[i].style!==style)
      if(!card.hidden) visible++
    })
    count.textContent = ' / '+String(visible).padStart(2,'0')
    for(const button of bar.querySelectorAll('button')){
      button.setAttribute('aria-pressed',button.value===style)
    }
  }
  if(videoTab){
    for(const style of ['', ...new Set(matches.map(v=>v.style))]){
      const button = element('button',style || 'All styles')
      button.value = style
      button.onclick = () => select(style)
      bar.append(button)
    }
  }
  select('')
  board.append(bar,grid)
  list.append(board)
}
