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
  },
  {
    id:'Mi173xGb0ZA', channel:'Raycast', style:'App showcase reels',
    title:'New Raycast. Coming 2026',
    idea:'Keep the command bar locked in the center while features swap around it. Cut on every keystroke so speed carries the whole edit.'
  },
  {
    id:'n5Vwrj1gEWs', channel:'The Browser Company', style:'App showcase reels',
    title:'Arc 1.0 | Everything or nothing',
    idea:'Open with fast text beats before showing a single screen. Let the interface arrive only when the tension peaks.'
  },
  {
    id:'6xJWQRVl9nw', channel:'Framer', style:'App showcase reels',
    title:'Framer: All Design, No Code, Real Websites',
    idea:'Drag one canvas element straight into a live browser frame. Match the cursor motion across the cut so design and output feel seamless.'
  },
  {
    id:'By9wCB9IZp0', channel:'Vercel', style:'App showcase reels',
    title:'Introducing v0: Generative UI',
    idea:'Start from a plain text prompt and snap straight into the rendered component. Trim the loading wait down to one clean beat.'
  },
  {
    id:'6dIwFoQ0eVg', channel:'Linear', style:'App showcase reels',
    title:'Introducing Linear Releases',
    idea:'Zoom tight onto one status change in dark mode and hold half a second after it settles. Let quiet UI contrast do the selling.'
  },
  {
    id:'SJ4u5pPMtKs', channel:'Ordinary Folk', style:'Short-form & Reels',
    title:'Ordinary Folk: Reel II',
    idea:'Carry one moving shape or color direction into the next shot. Chain five different projects together so the whole reel reads as one flow.'
  },
  {
    id:'jn3cjODop_s', channel:'Gawx 2', style:'Short-form & Reels',
    title:'TRAINS, a film by Gawx',
    idea:'Lock the camera to a repeating sound like rail clatter and cut on the rhythm. Drop one quiet wide hold between fast tactile close-ups.'
  },
  {
    id:'SxYzrzRjfsI', channel:'BUCK', style:'Short-form & Reels',
    title:'BUCK Sydney Turns Ten',
    idea:'Switch medium every two seconds—type, 3D, flat graphic—while keeping the focal point dead center so the eye never loses the beat.'
  },
  {
    id:'bqSY4MSvFc8', channel:'JR Alli', style:'Short-form & Reels',
    title:'LONDON - CITY IN MOTION',
    idea:'Speed-ramp into a hard whip-pan and land on a matching silhouette in the next scene. Layer street Foley under the track so every cut hits.'
  },
  {
    id:'Fab7sp30pg0', channel:'teenage engineering', style:'Product mockups',
    title:'introducing OP–1 field',
    idea:'Shoot hardware flat against a clean studio ground and let one sweeping light reveal its edges. Keep copy off the frame until the final card.'
  },
  {
    id:'x9KaDDcREUQ', channel:'teenage engineering', style:'Product mockups',
    title:'introducing TX–6 field mixer',
    idea:'Place a small device beside a human hand or everyday surface to sell its scale immediately. Let mechanical clicks carry the pacing.'
  },
  {
    id:'reUB7bT8chc', channel:'Nothing', style:'Product mockups',
    title:'Ear (a): Let’s Play',
    idea:'Pair stark industrial renders with one bold accent color on a clean surface. Alternate slow macro orbits with crisp snap cuts on the beat.'
  },
  {
    id:'ovF3w8neDUw', channel:'Daylight', style:'Product mockups',
    title:'Introducing the Daylight Computer',
    idea:'Contrast harsh backlit screens with calm daylight on paper-like hardware. Show the device outdoors in real hands before cutting to specs.'
  },
  {
    id:'UAO2urG23S4', channel:'Team Cherry', style:'Game trailers',
    title:'Hollow Knight - Release Trailer',
    idea:'Open quiet with lone footsteps and sparse piano, then escalate gameplay cuts as the score swells. Show combat readability at full speed.'
  },
  {
    id:'tW2KUxyq8Vg', channel:'ustwo games', style:'Game trailers',
    title:'Monument Valley 2 - Official Release Trailer',
    idea:'Let one impossible architectural rotation teach the whole mechanic with zero text. Hold two seconds on the clean geometry before cutting.'
  },
  {
    id:'X0b-qZTF0Mc', channel:'Annapurna Interactive', style:'Game trailers',
    title:'NEON WHITE | Launch Trailer',
    idea:'Match every card discard, jump, and shot to a hard drum hit. Use bold kinetic title slams between three-second gameplay bursts.'
  },
  {
    id:'VgCxJFMh1h8', channel:'Team Reptile', style:'Game trailers',
    title:'Bomb Rush Cyberfunk Official Release Trailer',
    idea:'Cut from street murals straight into kinetic movement across the city. Keep the camera low and close so speed and style read instantly.'
  },
  {
    id:'E0V2rPVQWfM', channel:'Playdead', style:'Game trailers',
    title:'INSIDE Trailer 2016',
    idea:'Drop all music and let footsteps, breath, and distant machinery build tension. Cut to black right before the danger lands.'
  },
  {
    id:'sIfP9h-H23s', channel:'Ordinary Folk', style:'App showcase reels',
    title:'Introducing Spline',
    idea:'Treat software like tactile sculpture instead of flat screenshots. Rotate one 3D form straight into the live tool UI so craft and function feel inseparable.'
  },
  {
    id:'1rsJaEdj5Is', channel:'Rive', style:'App showcase reels',
    title:'Rive for Product Design Reel 2025',
    idea:'Show real cursor hovers, drags, and state changes reacting live. Skip pre-rendered mockups so the viewer feels the responsiveness.'
  },
  {
    id:'U5f3iufE-bI', channel:'Wix Studio', style:'App showcase reels',
    title:'Wix Studio presents | agency showreel',
    idea:'Cut between contrasting website worlds on scroll momentum—editorial serif into dark WebGL into brutalist grid—so every frame feels distinct.'
  },
  {
    id:'VWoBAXWlkyg', channel:'Active Theory', style:'App showcase reels',
    title:'Active Theory Experiential Reel 2024',
    idea:'Let full-bleed browser experiments fill the entire screen with zero laptop bezels. Use sound design to give digital transitions physical weight.'
  },
  {
    id:'2R6o5t0VK_A', channel:'Things', style:'App showcase reels',
    title:'Meet the all-new Things',
    idea:'Slow down and leave generous whitespace around a single checkbox or drag gesture. Let calm restraint make the software feel trustworthy.'
  },
  {
    id:'aYoWAJz8LFw', channel:'Nothing', style:'App showcase reels',
    title:'Introducing Nothing OS 5.0',
    idea:'Build the entire edit around one signature motif like dot-matrix typography and sharp acoustic clicks. Keep every widget reveal tight and rhythmic.'
  },
  {
    id:'YVOw0TAO9ok', channel:'The Browser Company', style:'Launch ads',
    title:'Dia Browser | Never Explain Yourself Again',
    idea:'Lead with an honest human situation before cutting to the browser. Frame the software as quiet relief instead of a list of features.'
  },
  {
    id:'OGe1NYKhZE8', channel:'Dennis Müller', style:'Launch ads',
    title:'Amie Beta Launch',
    idea:'Break the polished corporate template with deadpan humor, quick personal cuts, and genuine excitement. Show personality before polish.'
  },
  {
    id:'a12S4ap6bgw', channel:'Notion', style:'Launch ads',
    title:'New Year. New You. Introducing Notion Faces.',
    idea:'Use hand-drawn line art and playful frame-by-frame swaps to launch a small feature. Keep the whole film under thirty seconds with zero wasted setup.'
  },
  {
    id:'NHodnYFUT_I', channel:'Figma', style:'Launch ads',
    title:'All the launches at Config 2025 | Figma',
    idea:'Pack multiple product updates into one kinetic montage by locking each tool reveal to a recurring grid wipe and crisp typographic title card.'
  },
  {
    id:'KRX1EXj6LaI', channel:'The Browser Company', style:'UI walkthroughs',
    title:'Our favorite (not-so-obvious) features in Arc Search',
    idea:'Walk through hidden details in a relaxed, direct voice like showing a friend your phone. Real hands and honest pacing beat scripted voice-over.'
  },
  {
    id:'RoDQpvi8HbA', channel:'Spline', style:'UI walkthroughs',
    title:'Introducing Timeline - A new way to animate in 3D with Spline',
    idea:'Pin a keyframe bar at the bottom of the screen while the viewport responds above it. Prove a whole workflow in under forty seconds.'
  },
  {
    id:'KhMb0-t2MyU', channel:'the light phone', style:'Product mockups',
    title:'Introducing the Light Phone III',
    idea:'Film matte hardware in natural light with quiet ambient room tone. Let slow, deliberate shots sell calm focus better than fast cuts ever could.'
  },
  {
    id:'VvtQ3yI5SJc', channel:'reMarkable', style:'Product mockups',
    title:'Introducing reMarkable Paper Pro — our most advanced paper tablet',
    idea:'Layer close-up stylus-on-paper Foley over tight macro shots of texture and ink. Make the viewer feel the surface before reading a single spec.'
  },
  {
    id:'g9YUmNSGh1A', channel:'DEPT®', style:'Short-form & Reels',
    title:'Trailer Demo Festival - Studio Dumbar',
    idea:'Project bold kinetic typography across real architectural screens and commuter spaces. Contrast rigid grid motion against people walking past.'
  },
  {
    id:'8wvjyNFF5hk', channel:'Ravie & Co.', style:'Short-form & Reels',
    title:'Ravie\'s 5-year Showreel (Design + Animation)',
    idea:'Chain sharp UI zooms, editorial typography, and smooth match-cuts at high tempo without losing legibility on a single focal element.'
  },
  {
    id:'n79P2olfK2U', channel:'Koto', style:'Short-form & Reels',
    title:'Koto Reel 2026',
    idea:'Cut from live web layouts straight to physical print, posters, and street signage. Show how one design system breathes across every medium.'
  },
  {
    id:'rVpTLNiTukI', channel:'It\'s Nice That', style:'Explainers',
    title:'The making of DEMO: The world’s largest design and motion festival | Studio Dumbar/DEPT®',
    idea:'Study how motion designers build work that reads cleanly from across a train station—scale, contrast, and rhythm that translate directly to hero web demos.'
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
