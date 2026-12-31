// References only. The images come from YouTube, and playback stays on YouTube.
const videoReferences = [
  {
    id:"1PBkkHi_yeQ", channel:"GoogleDoodles", style:"Cartoon & playful motion",
    title:"Halloween 2017 Google Doodle: Jinx's Night Out",
    idea:"Give one hand-drawn mascot a simple goal; animate a nervous anticipation, a playful overshoot and a confident settle."
  },
  {
    id:"WhWc3b3KhnY", channel:"Blender Studio", style:"Stylized animation & worlds",
    title:"Spring - Blender Open Movie",
    idea:"Show the environment as part of a character's journey: silhouettes, changing light and a patient reveal of scale."
  },
  {
    id:"dNJdJIwCF_Y", channel:"PES", style:"Stop-motion & tactile",
    title:"Fresh Guacamole by PES | Oscar Nominated Short",
    idea:"Transform common objects by matching their outlines across stop-motion cuts. Record tiny physical sounds for each transformation."
  },
  {
    id:"c8aFcHFu8QM", channel:"BBC Earth", style:"Nature documentary",
    title:"Planet Earth II: Official Extended Trailer | BBC Earth",
    idea:"Establish a habitat with a wide shot, then cut to quiet behavior at creature scale; use real atmosphere to connect the shots."
  },
  {
    id:"ZiULxLLP32s", channel:"National Geographic", style:"Ocean & underwater",
    title:"Coral Reefs 101 | National Geographic",
    idea:"Introduce an ecosystem from a wide underwater view, then use close-up textures and simple explanatory labels to establish relationships."
  },
  {
    id:"libKVRa01L8", channel:"National Geographic", style:"Space & science visualization",
    title:"Solar System 101 | National Geographic",
    idea:"Establish a whole solar system, then isolate each planet while maintaining visual scale cues and a consistent light direction."
  },
  {
    id:"a6g7aqILL3Y", channel:"National Geographic", style:"Macro & time-lapse",
    title:"Time-Lapse: Bizarre, Beautiful Ocean Creatures | Short Film Showcase",
    idea:"Treat small organic motion as choreography. Keep camera framing stable and emphasize texture, rhythm and shape changes."
  },
  {
    id:"uKT5bwMkOAw", channel:"Apple TV", style:"Editorial & title design",
    title:"Severance — Opening Title Sequence: Season 2 | Apple TV",
    idea:"Establish visual metaphors through surreal scale changes, recurring objects and measured camera movement."
  },
  {
    id:"v6ShNgpflKU", channel:"NOWNESS", style:"Craft & architecture",
    title:"In Residence: Sophie Hicks",
    idea:"Use architectural framing, a slow approach and natural light to establish a person through the space they inhabit."
  },
  {
    id:"QvW61K2s0tA", channel:"OK Go", style:"Experimental film & rhythm",
    title:"OK Go – The One Moment – Official Video",
    idea:"Plan a sequence of physical actions that reveal their structure when slowed down. Use original sound for the new work rather than the reference song."
  },
  {
    id:"9MWtNC_rZmI", channel:"Duolingo", style:"Cartoon & playful motion",
    title:"The Final Test starts now! | Duolingo Anime - Episode 1",
    idea:"Make a brand mascot expressive using strong poses, quick reaction cuts and short comic pauses instead of explanatory captions."
  },
  {
    id:"_ak5dFt8Ar0", channel:"Netflix", style:"Stylized animation & worlds",
    title:"The Mitchells vs. The Machines | Official Trailer | Netflix",
    idea:"Use hand-made scribble accents over a dimensional scene. Keep the accents attached to character actions, not random decoration."
  },
  {
    id:"EWEl8-PHhMI", channel:"PES", style:"Stop-motion & tactile",
    title:"Submarine Sandwich by PES",
    idea:"Use a fixed overhead camera and playful object substitutions; cut on hand movements to keep the action continuous."
  },
  {
    id:"bj2t7yGA_0M", channel:"BBC Earth", style:"Nature documentary",
    title:"A Journey Across Our Planet | 4K UHD | Planet Earth II | BBC Earth",
    idea:"Create a journey across contrasting biomes, using geography, texture and light as transitions instead of graphic effects."
  },
  {
    id:"1QeMXEm-BNQ", channel:"National Geographic", style:"Ocean & underwater",
    title:"OceanXplorers: Giants of the Deep with James Cameron (Full Episode)",
    idea:"Move from expedition preparation to exploration and discovery. Use depth, lighting and human-scale details to establish the vastness."
  },
  {
    id:"nr5Pj6GQL2o", channel:"NASA Goddard", style:"Space & science visualization",
    title:"Tour of the Moon in 4K",
    idea:"Glide over terrain and lock onto one crater before expanding to its surroundings; keep geographical callouts unobtrusive."
  },
  {
    id:"_vhf0RZg0fg", channel:"National Geographic", style:"Macro & time-lapse",
    title:"Stunning Time-Lapse Video: Elemental Iceland | National Geographic",
    idea:"Condense weather, light and landscape changes into short photographic holds; transition between compatible horizon lines."
  },
  {
    id:"Sks_fMr2Yss", channel:"FORMULA 1", style:"Editorial & title design",
    title:"New 2026 F1 Opening Titles",
    idea:"Build a fast identity sequence around aligned portraits, strong type and match cuts that maintain screen position."
  },
  {
    id:"REa3Ahz7dig", channel:"The B1M", style:"Craft & architecture",
    title:"Building London's Multi-Faceted Skyscraper",
    idea:"Move from exterior footage to a simplified structural diagram, maintaining orientation and callout scale through the transition."
  },
  {
    id:"qybUFnY7Y8w", channel:"OK Go", style:"Experimental film & rhythm",
    title:"OK Go - This Too Shall Pass - Rube Goldberg Machine - Official Video",
    idea:"Connect successive visual actions so each causes the next, using continuous spatial logic and a satisfying final payoff."
  },
  {
    id:"w0ffwDYo00Q", channel:"Simon's Cat", style:"Cartoon & playful motion",
    title:"Cat Man Do - Simon's Cat",
    idea:"Use black ink lines and a plain background. Build a gag around a repeated action, changing the timing on the final beat."
  },
  {
    id:"UUqUZ7uumqE", channel:"Sony Pictures Animation", style:"Stylized animation & worlds",
    title:"Spider-Man: Across the Spider-Verse | Official Trailer | Sony Animation",
    idea:"Differentiate two visual worlds with distinct ink, texture and movement cadence, using a motivated transition between them."
  },
  {
    id:"BDzufeEPQl0", channel:"LEGO", style:"Stop-motion & tactile",
    title:"LEGO Basketball Stop-Motion!",
    idea:"Build a tiny action from posed frames. Establish a clear silhouette, then exaggerate the timing of the bounce and landing."
  },
  {
    id:"JkaxUblCGz0", channel:"Netflix", style:"Nature documentary",
    title:"Our Planet | Forests | FULL EPISODE | Netflix",
    idea:"Practice layered framing through foliage and alternate distant landscapes with intimate detail. Let ambient sound carry slower sections."
  },
  {
    id:"L4qM1IEhtNQ", channel:"National Geographic", style:"Ocean & underwater",
    title:"Experience the Underwater World Through the Eyes of a Free Diver | Short Film Showcase",
    idea:"Let the camera follow an uninterrupted descent; reduce visual noise and sound as the scene moves into darker water."
  },
  {
    id:"crXGmeWFb9o", channel:"NASA Goddard", style:"Space & science visualization",
    title:"360 Video: NASA Simulation Plunges Into a Black Hole",
    idea:"Use viewpoint movement, orientation markers and changing scale to explain an otherwise invisible scientific process."
  },
  {
    id:"xTvvQ65jWVs", channel:"National Geographic", style:"Macro & time-lapse",
    title:"Time-Lapse: Lose Yourself in the Night Sky | Short Film Showcase",
    idea:"Use the horizon as a stable anchor while the sky moves; reserve the clearest dark frame for the visual payoff."
  },
  {
    id:"4pj4RciKV5c", channel:"Adobe Creative Cloud", style:"Editorial & title design",
    title:"OFFSET: Kinetic Typography with Mat Voyce | Adobe Creative Cloud",
    idea:"Treat letters as characters with different movement weights. Preserve readability at the landing frame after every expressive beat."
  },
  {
    id:"J6C8ESEAeAo", channel:"UNESCO", style:"Craft & architecture",
    title:"Washi, craftsmanship of traditional Japanese hand-made paper",
    idea:"Show a process through raw material, hands, tools and the finished object; use close-up physical sounds and patient pacing."
  },
  {
    id:"tDW-1JIa2gI", channel:"Rotten Tomatoes Classic Trailers", style:"Experimental film & rhythm",
    title:"Koyaanisqatsi Official Trailer #1",
    idea:"Contrast the tempo of natural and urban movement through deliberate time-lapse and slow holds; make visual rhythm carry the narrative."
  },
  {
    id:"7Q4tHIp8UoI", channel:"Ordinary Folk", style:"Cartoon & playful motion",
    title:"Google Montage",
    idea:"Build a sequence of colorful graphic vignettes. Match adjacent silhouettes and land each shape on the next visual beat."
  },
  {
    id:"mM6cLnscmO8", channel:"Walt Disney Animation Studios", style:"Stylized animation & worlds",
    title:"Paperman Trailer",
    idea:"Tell a tiny emotional story using expressive silhouettes, a restrained palette and one recurring physical object."
  },
  {
    id:"0_9lUIX48JY", channel:"LAIKA Studios", style:"Stop-motion & tactile",
    title:"An Epic Step Forward: Behind the Scenes of Kubo and the Two Strings",
    idea:"Study production-scale physical sets; test a shallow focus pull across textured objects with controlled studio lighting."
  },
  {
    id:"pnRNdbqXu1I", channel:"National Geographic", style:"Nature documentary",
    title:"Iceland Is Growing New Forests for the First Time in 1,000 Years | Short Film Showcase",
    idea:"Connect landscape history with a human-scale interview and visible environmental detail. Give the story room to breathe."
  },
  {
    id:"51jB8YljliM", channel:"National Geographic", style:"Ocean & underwater",
    title:"Deadly Flamboyant Cuttlefish Puts on Flashy Display | Short Film Showcase",
    idea:"Build a macro sequence around color changes and unusual movement. Hold the primary subject against a softer background."
  },
  {
    id:"Q3YYwIsMHzw", channel:"NASA Goddard", style:"Space & science visualization",
    title:"NASA | Earth at Night",
    idea:"Reveal a globe gradually through sparse light, then use smooth regional moves instead of fast cuts to communicate geographic patterns."
  },
  {
    id:"61UMtYTlDJs", channel:"National Geographic", style:"Macro & time-lapse",
    title:"Spellbinding Time-Lapses of an African Desert | Short Film Showcase",
    idea:"Explore light passing over sand and rock, cutting between matching textures and shapes rather than forcing fast effects."
  },
  {
    id:"LCfBYE97rFk", channel:"Netflix", style:"Editorial & title design",
    title:"Abstract: The Art of Design | Paula Scher: Graphic Design | FULL EPISODE | Netflix",
    idea:"Connect an interview to archival type and environmental signage. Use typography as image and as a clear information hierarchy."
  },
  {
    id:"aPb-slJH9Vs", channel:"Faber-Castell", style:"Craft & architecture",
    title:"How we make pencils",
    idea:"Follow the object through consecutive production stages. Match direction and scale between machines to communicate continuity."
  },
  {
    id:"6YD25EoV5Oo", channel:"Scene", style:"Cartoon & playful motion",
    title:"Google Material 3 Expressive | Data's New Language",
    idea:"Choreograph elastic geometric shapes around a real interface; reserve the longest hold for the actual interaction result."
  },
  {
    id:"eebQYIUxjGw", channel:"GOBELINS", style:"Stylized animation & worlds",
    title:"DUO - Animated Short Film 2014 - GOBELINS",
    idea:"Practice readable character staging with contrasting personalities and one clear action at a time."
  },
  {
    id:"wxXBcnrPw0w", channel:"Wallace & Gromit", style:"Stop-motion & tactile",
    title:"The Birth of Wallace & Gromit | A Grand Night In: The Story of Aardman",
    idea:"Show how a single expressive prop or mouth shape changes a character's emotion; hold the reaction just long enough."
  },
  {
    id:"VNGUdObDoLk", channel:"National Geographic", style:"Nature documentary",
    title:"Volcanoes 101 | National Geographic",
    idea:"Combine location footage with a clean diagram explaining the process; keep maps anchored and labels short."
  },
  {
    id:"ryRcPeOM1sY", channel:"MBARI", style:"Ocean & underwater",
    title:"10 minutes of fascinating deep-sea animals | Into The Deep",
    idea:"Frame one specimen at a time in a black field. Add restrained depth or species labels only when they clarify the scene."
  },
  {
    id:"JiqfafdHn9k", channel:"NASA Video", style:"Space & science visualization",
    title:"Flight Through the Orion Nebula in Visible and Infrared Light - 360 Video",
    idea:"Make a journey through layered depth. Compare two visual representations with aligned spatial landmarks so the changes are legible."
  },
  {
    id:"I8W4LyIXINE", channel:"National Geographic", style:"Macro & time-lapse",
    title:"Time-Lapse: Beautiful Cacti Bloom Before Your Eyes | Short Film Showcase",
    idea:"Make growth feel like an unfolding graphic. Lock the camera, control the light and let the subject reveal its own geometry."
  },
  {
    id:"mTzHxNMK0bU", channel:"New York Times Opinion", style:"Editorial & title design",
    title:"Seeing the Invisible | Op-Docs | The New York Times",
    idea:"Give an invisible concept a visual metaphor, then use repeated imagery and careful narration timing to build meaning."
  },
  {
    id:"7FVO5Xy4-Nw", channel:"Great Big Story", style:"Craft & architecture",
    title:"Making Mini Worlds in Minute Detail",
    idea:"Alternate macro production detail with a wider reveal of the incredibly small scene; maintain believable material and scale cues."
  },
  {
    id:"IWfWX8MJ4kE", channel:"BUCK", style:"Cartoon & playful motion",
    title:"Mailchimp \"Momentum\" (2020)",
    idea:"Turn abstract workflow steps into a character-led sequence with playful proportions, a tiny action and a surprising payoff."
  },
  {
    id:"f7EDFdA10pg", channel:"GKIDS Films", style:"Stylized animation & worlds",
    title:"THE BOY AND THE HERON | Official Teaser Trailer",
    idea:"Hold on atmospheric scenery before revealing movement. Use foreground layers to give a drawn environment depth."
  },
  {
    id:"RZR_b753ZJ0", channel:"TED-Ed", style:"Stop-motion & tactile",
    title:"Making a TED-Ed Lesson: Bringing a pop-up book to life",
    idea:"Build a paper world that unfolds from a flat surface, using fold hinges and contact shadows to make the movement believable."
  },
  {
    id:"D8v4T-dj7jI", channel:"National Geographic", style:"Nature documentary",
    title:"This Man Helps Nat Geo Photographers Get the Shot | National Geographic",
    idea:"Reveal the human work behind a spectacular image: preparation, waiting, then the payoff. Use practical sounds rather than score alone."
  },
  {
    id:"kAphgHhlteM", channel:"BBC Earth", style:"Ocean & underwater",
    title:"Blue Planet II Official Trailer 2 | BBC Earth",
    idea:"Alternate immersive wide scenes and detailed underwater action. Match the direction of current or animal motion between shots."
  },
  {
    id:"0FH9cgRhQ-k", channel:"Kurzgesagt – In a Nutshell", style:"Space & science visualization",
    title:"The Largest Black Hole in the Universe - Size Comparison",
    idea:"Compare enormous scales through successive zoom-outs and one stable familiar reference; avoid changing units without a visual bridge."
  },
  {
    id:"EjIbmQsWtqc", channel:"The Slow Mo Guys", style:"Macro & time-lapse",
    title:"Macro Pupil Constricting in Slow Motion - The Slow Mo Guys",
    idea:"Use slow motion to isolate one tiny change that is normally invisible; explain it with a before-and-after view, not dense copy."
  },
  {
    id:"EFdAOiNXUKY", channel:"Ordinary Folk", style:"Cartoon & playful motion",
    title:"Ordinary Folk",
    idea:"Build a compact metaphor with simple illustrated objects. Use color and scale to guide attention without extra labels."
  },
  {
    id:"PaErPyEnDvk", channel:"Kurzgesagt – In a Nutshell", style:"Ocean & underwater",
    title:"What's Hiding at the Most Solitary Place on Earth? The Deep Sea",
    idea:"Build a vertical journey by moving progressively through depth zones, with scale landmarks and increasingly subdued colors."
  },
  {
    id:"bX5lYkXc79Q", channel:"GoogleDoodles", style:"Cartoon & playful motion",
    title:"360 Google Doodles/Spotlight Stories: Back to the Moon",
    idea:"Treat the canvas as a stage; move a curious character through successive theatrical worlds with clean scene reveals."
  },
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
  },
  {
    id:'3LiDd6PG_Rc', channel:'Ilja van Eck', style:'Websites & scroll',
    title:'The New Webflow Interactions by GSAP is here!',
    idea:'Tie one hero layout shift directly to scroll progress. Let elements settle cleanly on a gentle ease instead of bouncing.'
  },
  {
    id:'ZGnddZGUQ-I', channel:'Hon Tran, Awwwards Jury', style:'Websites & scroll',
    title:'Mat Voyce website walkthrough — Awwwards Site of the Day',
    idea:'Walk through one standout site section by section and point out the single scroll or hover move that gives it personality.'
  },
  {
    id:'pLgPFfFdpDs', channel:'Webflow', style:'Websites & scroll',
    title:'Introducing Webflow',
    idea:'Cut straight from a visual layout adjustment to the live responsive result. Keep the canvas and output aligned across the edit.'
  },
  {
    id:'lIsHZfRl2zw', channel:'Stripe', style:'Websites & scroll',
    title:'Stripe Sessions 2026 | Keynote',
    idea:'Frame big product ideas inside crisp dark-on-light contrast and disciplined grids. Use measured pacing so every stat lands cleanly.'
  },
  {
    id:'UXVIJ2XKdCU', channel:'Orpetron', style:'Websites & scroll',
    title:'ACTIVE THEORY V6',
    idea:'Fill the viewport edge-to-edge with interactive motion and zero browser chrome. Let subtle depth and responsive cursor shifts carry the mood.'
  },
  {
    id:'ab5T0-_q08s', channel:'Apple Developer', style:'Mobile app flows',
    title:'The 2026 Apple Design Award winners are here!',
    idea:'Highlight each app through one unmistakable interaction in three seconds. Keep hands and screens clean with zero visual clutter.'
  },
  {
    id:'MhHFeKu_KEM', channel:'Cron Calendar', style:'Mobile app flows',
    title:'Cron is the Productivity App of the Year!',
    idea:'Focus on keyboard shortcuts and crisp calendar dragging. Let fast, quiet utility feel more impressive than flashy transitions.'
  },
  {
    id:'FHA5YZEAYOc', channel:'The Browser Company', style:'Mobile app flows',
    title:'Why is Arc Search a better mobile browser?',
    idea:'Show the everyday problem with thumb reach first, then demonstrate one swipe or tap that removes the extra step.'
  },
  {
    id:'QCd3WlwqMiM', channel:'Raycast', style:'Mobile app flows',
    title:'Unboxing Raycast for iOS',
    idea:'Open on the tactile feel of launching the app on a real phone. Keep every command screen dark, sharp, and immediately legible.'
  },
  {
    id:'n17dnMChX14', channel:'Google Design', style:'Design systems & typography',
    title:'Introducing: Material 3 Expressive',
    idea:'Show how one shape, color, and motion token scales consistently across buttons, cards, and notifications in real time.'
  },
  {
    id:'Ly67YrHV-pA', channel:'BUCK', style:'Design systems & typography',
    title:'IBM Design Language - Motion (2018-2019)',
    idea:'Contrast two distinct motion curves side by side so the viewer can feel the difference between productive and expressive movement.'
  },
  {
    id:'m1diVY4Uzjc', channel:'Google Design', style:'Design systems & typography',
    title:'Material makes it possible',
    idea:'Start with a single geometric component and morph it through states to prove the whole system shares one physics rule.'
  },
  {
    id:'MJTCfSFLUGE', channel:'Figma', style:'Design systems & typography',
    title:'Config 2024: Design systems best practices | Figma',
    idea:'Tie each principle directly to a component toggle on screen. Keep labels sparse so the visual diff explains the rule.'
  },
  {
    id:'JORXM6YVYYQ', channel:'Friends of Figma, Portugal', style:'Design systems & typography',
    title:'Apple Human Interface Guidelines | Unboxing Design Systems - Episode 4',
    idea:'Compare native controls directly against custom UI to show where restraint and platform familiarity speed up comprehension.'
  },
  {
    id:'Jxa8L0EV9F0', channel:'Loom', style:'Onboarding & micro-interactions',
    title:'Work Faster and Smarter with Loom AI',
    idea:'Start with a raw recording and cut straight to the cleaned summary. Show the time saved in one clear visual beat.'
  },
  {
    id:'S92KX8-Hmlc', channel:'Notion', style:'Onboarding & micro-interactions',
    title:'Introducing the new Notion AI',
    idea:'Demonstrate a single inline prompt turning messy notes into structure without leaving the page or switching tabs.'
  },
  {
    id:'lNmO7fDiyuE', channel:'Vercel', style:'Onboarding & micro-interactions',
    title:'Vercel Ship 2025: Opening Keynote',
    idea:'Sequence product drops around tight typographic cards and crisp terminal-to-browser reveals. Keep momentum high with zero dead air.'
  },
  {
    id:'cS_OVR96EZk', channel:'Craft Docs', style:'Onboarding & micro-interactions',
    title:'Bring Your Ideas to Life with Craft Docs',
    idea:'Lead with warm paper-like spacing and gentle card transitions so a first-run workspace feels inviting before a single word is typed.'
  }
]

// Timelines are original, adaptable recipes, not reconstructions of the references.
const briefRecipes = {
  "Cartoon & playful motion": [18, "16:9", "0–3s: establish one simple character goal. 3–8s: stage the attempt with clear anticipation. 8–14s: exaggerate one change, then settle. 14–18s: hold the payoff.", "Use original shapes and poses. Test the silhouette at thumbnail size; use drawings on twos (12 poses/s in a 24fps scene) when a handmade feel fits.", "Record or design a small set of original taps, stretches and impacts. Leave a short pause before the payoff."],
  "Stylized animation & worlds": [30, "16:9", "0–5s: establish the world and a readable silhouette. 5–15s: follow one action through foreground, midground and background. 15–25s: transition to a contrasting space using a shared shape. 25–30s: settle on the consequence.", "Create an original scene, not the reference characters or locations. Lock light direction; move background layers at different speeds only when depth calls for it.", "Separate room tone, character sounds and the transition cue. Keep ambience continuous across the cut."],
  "Stop-motion & tactile": [20, "16:9", "0–3s: show the starting object and work surface. 3–12s: perform three physical transformations. 12–17s: reveal the combined result. 17–20s: hold.", "Lock exposure, white balance and tripod. Shoot original objects at 12 poses/s on a 24fps timeline; align each substitution to the prior silhouette.", "Record one distinct texture or contact sound per material. Sync the accent to the first changed frame."],
  "Nature documentary": [35, "16:9", "0–6s: establish the habitat. 6–18s: follow one real behavior or process from wide to close. 18–29s: reveal a meaningful detail. 29–35s: return to context.", "Work with authorized footage. Maintain geographic and temporal continuity; use verified species/location labels only when helpful. Never invent a wildlife event.", "Carry real location ambience between shots; make narration intelligible and avoid overpowering the habitat sound."],
  "Ocean & underwater": [30, "16:9", "0–4s: establish surface or initial depth. 4–14s: descend past two clear landmarks. 14–25s: isolate one subject or zone. 25–30s: hold the discovery with scale context.", "Use authorized footage or original visualization. Keep depth and scale labels factual; reduce color and light with depth without crushing the subject into black.", "Fade surface sound into a restrained underwater bed. Use no unnecessary impact or riser."],
  "Space & science visualization": [30, "16:9", "0–5s: establish a familiar scale or orientation. 5–15s: move toward the subject. 15–25s: demonstrate the relationship using one aligned comparison. 25–30s: hold the conclusion.", "Use verified units and datasets; label schematic/not-to-scale elements honestly. Maintain camera orientation and consistent illumination.", "Use subtle original ambience and one cue at the comparison. Give the explanation priority over effects."],
  "Macro & time-lapse": [20, "16:9", "0–3s: establish the surface with a stable frame. 3–12s: compress the change in time, with one visible anchor. 12–17s: reveal the final detail. 17–20s: hold before returning to context.", "Lock focus, exposure and framing unless a deliberate focus pull is essential. Use real footage or clearly labeled simulation. Avoid interpolation that invents detail.", "Use quiet diegetic texture or silence; introduce a subtle original accent at the decisive visible change."],
  "Editorial & title design": [18, "16:9", "0–3s: introduce the visual motif. 3–8s: reveal the first meaningful phrase. 8–14s: build two related visual transformations. 14–18s: hold one final, readable composition.", "Use original copy, a single type family or intentional pair, a fixed grid and at most two accent colors. Align matching letterforms across cuts. Give each readable title at least 1s.", "Use precise original sound accents at actual typographic landings, not every letter."],
  "Craft & architecture": [30, "16:9", "0–5s: wide shot of the object or space. 5–15s: two close-ups showing how it is made. 15–24s: demonstrate a change or structural relationship. 24–30s: wide reveal of the finished result.", "Keep camera direction, material and scale consistent. Use side lighting and authentic textures; annotate one meaningful detail instead of decorating every surface.", "Record real handling, tool and room sounds. Carry sound from the next shot slightly before the cut."],
  "Experimental film & rhythm": [20, "16:9", "0–4s: establish a repeated visual rule. 4–11s: repeat the rule with two variations. 11–17s: break the rule in a meaningful way. 17–20s: hold or loop back to the beginning.", "Design your own motif and film it or animate it from original assets. Match screen position, direction and scale between adjacent frames; avoid arbitrary glitch transitions.", "Build an original rhythmic bed from Foley or licensed sound. Alternate dense and quiet beats to emphasize the reveal."],
  "Cinematic storytelling": [35, "16:9", "0–5s: establish a place or person without explanation. 5–16s: introduce two details that imply a question. 16–29s: resolve it through one motivated action or change of viewpoint. 29–35s: hold the aftermath.", "Use an original situation and a restrained shot list. Maintain screen direction, eyelines and consistent lighting. Let production design tell the story instead of captions.", "Use J-cuts/L-cuts for ambience or dialogue, one memorable practical sound and a quieter final beat. Avoid a reference soundtrack."],
  "Launch ads": [30, "16:9", "0–3s: demonstrate a real problem or intriguing product detail. 3–7s: reveal the actual product. 7–22s: show two concrete actions and their results. 22–27s: prove the main benefit. 27–30s: hold product name and relevant next action.", "Use current, real product footage, own typography and brand colors. Make the benefit visible before naming it. Show one feature at a time; no made-up metrics, filler copy or generic icon montage.", "Use original or licensed music only if needed; let precise clicks and material Foley carry product actions. Leave a clean final audio tail."],
  "UI walkthroughs": [35, "16:9", "0–4s: show the completed result. 4–9s: establish how to begin. 9–25s: follow one real workflow in two or three actions. 25–31s: prove the outcome. 31–35s: show where to repeat it.", "Record a real working interface at native resolution. Lock the viewport and crop around the active control; keep the same control in the same screen position across cuts. Hold results for at least 1s; no invented UI.", "Use quiet click or swipe sounds only on visible interactions. Remove idle recording time without clipping voice or action."],
  "Explainers": [40, "16:9", "0–5s: pose one specific question. 5–15s: establish a familiar baseline. 15–30s: demonstrate the mechanism in two visual steps. 30–36s: resolve the question with a comparison. 36–40s: hold the takeaway.", "Use one visual idea per sentence, short labels, verified facts and a consistent scale. Show the mechanism rather than illustrating every spoken word.", "If narration is needed, write concise original lines and align each to the visible change. Duck ambience under speech."],
  "Brand films": [35, "16:9", "0–5s: introduce a real person, object or place. 5–16s: show an authentic detail that reveals a need. 16–28s: show the consequence of an action. 28–35s: end on one honest image and optional brand name.", "Build around an original story or authorized footage. Show rather than claim values; avoid stock montage, fake testimonials and sales-heavy text.", "Prioritize location sound and a natural voice if needed. Use a restrained original/licensed bed and leave silence for emotional beats."],
  "App showcase reels": [25, "16:9", "0–3s: show the actual app in its strongest state. 3–8s: demonstrate the first real interaction. 8–15s: match-cut to a second workflow using the same focal position. 15–21s: show the result or a satisfying micro-interaction. 21–25s: settle on the app name.", "Capture real screens at native resolution. Preserve the UI, align navigation anchors across transitions, and show gestures at believable speed. Use no fake screens, random text animation or bezel that hides the interface.", "Design restrained clicks, swipes and soft mechanical accents from original or licensed sounds. Sync them to visible actions; no impact on every cut."],
  "Short-form & Reels": [20, "9:16", "0–2s: open with the most arresting real action. 2–7s: establish one idea. 7–14s: show two related variations or states. 14–18s: deliver a visual payoff. 18–20s: hold or create a clean loop.", "Frame for portrait from the start. Keep essential text and UI in the middle 80% of width and away from the top/bottom 15%. Match position or motion across cuts; do not crop key information.", "Build a tight rhythm from original or licensed audio and practical sounds. Leave enough quiet between accents so they remain meaningful."],
  "Product mockups": [25, "16:9", "0–4s: introduce a surface or detail. 4–10s: reveal the full object with a motivated camera move. 10–18s: demonstrate the real use or control. 18–22s: show the outcome. 22–25s: hold the original product silhouette/name.", "Use accurate product proportions and assets. For hardware, keep material, light and contact shadows consistent; for software, composite real UI into a correctly tracked frame without distortion.", "Use material Foley and subtle atmosphere; keep the sound tied to demonstrated use, not fake mechanical effects."],
  "Game trailers": [35, "16:9", "0–5s: establish your original game's world. 5–12s: show an actual core mechanic without a cut hiding it. 12–25s: escalate through two distinct gameplay situations. 25–31s: show a memorable moment. 31–35s: hold title and real release/platform info if supplied.", "Use authorized footage from the actual build. Keep the action readable at gameplay speed; avoid presenting cinematics as gameplay or copying shots, characters, maps, or music from the reference.", "Keep game audio or authorized original sound in sync with actions. Build tension with contrast instead of a constant wall of hits."],
  "Websites & scroll": [24, "16:9", "0–4s: establish the live page at its natural viewport. 4–10s: demonstrate one meaningful scroll section. 10–17s: show an interactive control or hover state. 17–21s: reveal the result or responsive state. 21–24s: settle on a clean overview.", "Record the live site, not a fake design. Capture at a fixed viewport/DPR; ease scroll speed with the actual page, align anchors between views, and avoid accelerated footage that hides jank.", "Use a small number of tactile accents on actual actions. Keep quiet during clean scrolls."],
  "Mobile app flows": [25, "9:16", "0–3s: establish the actual home or first screen. 3–8s: show one clear thumb-sized action. 8–16s: follow the resulting screen through a second action. 16–22s: show success or completion. 22–25s: hold.", "Use native device recording and true aspect ratio. Keep taps visible without oversized fake cursors; preserve gesture direction, screen alignment and readable labels. Do not invent UI.", "Use subtle original tap/confirmation sounds at action onset. Preserve a quiet background."],
  "Design systems & typography": [24, "16:9", "0–4s: establish one real token or type rule. 4–10s: compare two component states on the same baseline. 10–18s: apply the rule to two different components. 18–24s: reveal the system together.", "Use actual design tokens and components. Keep type size, baselines and scale consistent within comparisons; label only properties that change. Never claim a token exists if it does not.", "Use a repeatable, quiet original cue for state changes. Hold comparison frames long enough to read."],
  "Onboarding & micro-interactions": [24, "16:9", "0–4s: show the user's initial goal. 4–9s: perform the first action. 9–17s: show immediate feedback and a meaningful state change. 17–21s: demonstrate completion. 21–24s: hold the useful final state.", "Capture the real flow using realistic input and actual empty/success/error states. Keep positions and gesture direction stable, avoid forced cursor loops and never fabricate AI output.", "Give tactile feedback only when UI responds. Use a restrained original confirmation sound; avoid exaggerated swooshes."]
}

function videoUrl(video){
  return 'https://www.youtube.com/watch?v='+video.id
}

function videoBrief(video, project=''){
  const [duration,ratio,timeline,visual,sound] = briefRecipes[video.style]
  const dimensions = ratio==='9:16' ? '1080×1920' : '1920×1080'
  return [
    ['Goal', 'Create and deliver an original '+duration+'-second '+video.style.toLowerCase()+' video for '+(project.trim() || 'the project and materials I supply in this conversation or workspace')+'. Use the actual subject, assets and identity of my project. Respect any duration or format I explicitly requested.'],
    ['Reference & adaptation', video.title+' — '+video.channel+'\n'+videoUrl(video)+'\nApply this creative technique to my own subject: '+video.idea+' Review the reference if accessible; if not, use the written technique without pretending you watched it. Do not reproduce its exact shots, assets, branding or music.'],
    ['Shot plan', timeline+' Incorporate the reference-specific technique in at least one of these beats. Adjust the timings only to suit the actual material, maintaining a clear beginning, development and payoff.'],
    ['Visual direction', visual+' Match my existing visual identity. Use sharp framing, restrained motion and deliberate negative space. No generic gradient overlays, unnecessary captions or effects that hide the subject.'],
    ['Sound & edit', sound+' Use my provided or licensed audio, or create original sound. Keep voice (if present) intelligible; remove clipping, abrupt cuts and unwanted silence.'],
    ['Execution & delivery', 'Inspect my files and footage first; use the existing editing workflow or renderer. Make a concise asset/shot list, then create the edit using the available tools—not only a concept. Ask only if essential source material is missing; otherwise make and disclose reasonable assumptions. Default export: '+dimensions+' ('+ratio+'), 30fps (24fps for stop-motion), H.264 MP4 with AAC audio. Review the rendered video for readable UI/text, smooth continuity, sharp assets and audio sync. Fix failures before delivering the final file and mention any missing footage or unverified facts. If rendering is unavailable, give the timed shot list, exact asset requirements and implementation instructions without claiming a video was made.']
  ]
}

function videoPrompt(video, project=''){
  return videoBrief(video,project).map(([title,body])=>title.toUpperCase()+'\n'+body).join('\n\n')
}

function copyControl(button,idle,getText){
  button.type = 'button'
  button.setAttribute('aria-live','polite')
  let reset
  button.onclick = async () => {
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(getText())
      button.textContent = 'Copied'
    } catch {
      button.textContent = 'Retry'
    }
    reset = setTimeout(()=>{ button.textContent = idle },1800)
  }
}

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
  const url = videoUrl(video)
  const promptText = videoPrompt(video)
  const card = element('div','')
  card.className = 'video-card'
  const link = element('a','')
  link.href = url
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

  const actions = element('div','')
  actions.className = 'video-actions'
  const open = element('button','Open editing brief ↗')
  open.className = 'video-open'
  open.type = 'button'
  open.setAttribute('aria-label','Open editing brief for '+video.title)
  open.onclick = () => openVideoBrief(video)
  const copyPrompt = element('button','Copy prompt')
  copyPrompt.setAttribute('aria-label','Copy prompt for '+video.title)
  copyControl(copyPrompt,'Copy prompt',()=>promptText)
  actions.append(open,copyPrompt)
  card.append(link,tip,actions)
  return card
}

function openVideoBrief(video){
  const el = id => document.getElementById(id)
  const dialog = el('video-brief')
  const project = el('video-project')
  const content = el('video-brief-content')
  const copy = el('video-brief-copy')
  const link = el('video-brief-watch')
  el('video-brief-title').textContent = video.title
  el('video-brief-meta').textContent = video.style+' / '+video.channel
  el('video-brief-cover').replaceChildren(videoStill(video.id,'hqdefault'))
  el('video-brief-stills').replaceChildren(...[1,2,3].map(n=>videoStill(video.id,n)))
  link.href = videoUrl(video)
  project.value = ''
  function update(){
    content.replaceChildren(...videoBrief(video,project.value).map(([title,body])=>{
      const section = element('section','')
      section.append(element('h3',title),element('p',body))
      return section
    }))
    copy.textContent = 'Copy prompt'
  }
  project.oninput = update
  copyControl(copy,'Copy prompt',()=>videoPrompt(video,project.value))
  copyControl(el('video-brief-link'),'Copy link',()=>videoUrl(video))
  el('video-brief-link').textContent = 'Copy link'
  el('video-brief-close').onclick = () => dialog.close()
  update()
  dialog.showModal()
  dialog.scrollTop = 0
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
