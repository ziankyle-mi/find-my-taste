/* Source is a bundled skill folder, a GitHub URL or empty for private previews. */
const skills = [
  {
    name: "Icon Workshop",
    topic: "Design",
    source: "icon-workshop",
    tag: "24PX // SVG",
    note: "Draw three distinct app icons and check which one reads at small sizes.",
    when: "You need a simple mark for an Android app. Bring its name, purpose and colors.",
    prompt: "Draw three one-color SVG icons for Lowindex, an offline encyclopedia. Try an index tab, a cut page and a shelf. Compare them at 24 px.",
    result: "Three editable marks and a size check. For example, the tab stays visible at 24 px while the page fold disappears."
  },
  {
    name: "Trace My Code",
    topic: "Code",
    source: "trace-my-code",
    tag: "STEP 01 → 03",
    note: "Follow one input through a program and see exactly where the result changes.",
    when: "You can run a lab exercise but need to explain it in class. Paste the code and one input.",
    prompt: "Walk through this Python loop one step at a time. Show i and total after each pass, then quiz me.\n\ntotal = 0\nfor i in range(1, 4):\n    total += i",
    result: "The running totals are 1, 3 and 6. The loop stops before 4. What changes if the upper limit becomes 5?"
  },
  {
    name: "Exam Reviewer",
    topic: "Study",
    source: "exam-reviewer",
    tag: "Q&A // NOTES",
    note: "Turn lecture notes into a reviewer, then practice one question at a time.",
    when: "Two terms keep getting mixed up before an exam. Attach the lecture slides or paste your notes.",
    prompt: "Use only my attached operating systems notes. Compare processes and threads with one practice example. Ask one question at a time and revisit mistakes.",
    result: "A side-by-side comparison followed by one question. Which resources can two threads in the same process share?"
  },
  {
    name: "Android UI Review",
    topic: "Design",
    source: "android-ui-review",
    tag: "THUMB // 390PX",
    note: "Check an Android screen for crowded controls and awkward thumb reach.",
    when: "You are refining a launcher or reader. Attach screenshots of the starting screen and the next step.",
    prompt: "Review these screenshots of my minimalist launcher. Trace how I would open an app with one hand. Give me three changes I can test on a phone.",
    result: "One test might be to open the drawer, search, then press Back. Check whether the search stays visible above the keyboard."
  },
  {
    name: "Roblox Playtest",
    topic: "Code",
    source: "roblox-playtest",
    tag: "SPAWN // 01:00",
    note: "Plan a first-minute test for a new player on mobile and desktop.",
    when: "Players miss the first action or get stuck. Describe the objective and what happens at spawn.",
    prompt: "In my Roblox tower defense game, players buy a defender and place it on a tile. Plan the first minute on touch and mouse. Include a missed tap and a late join.",
    result: "Tap outside the grid, then place on a valid tile. The balance should decrease once and both players should see one defender."
  },
  {
    name: "Campus Writer",
    topic: "Writing",
    source: "campus-writer",
    tag: "60W // PRESS",
    note: "Turn event notes into a student organization caption or news story.",
    when: "You have a results sheet and a rough recap. Supply the organizer, event, date, venue and confirmed names.",
    prompt: "Draft a 60-word campus quiz bee caption from the event notes I attach. Preserve team rankings and list details that still need checking separately.",
    result: "A short results-led caption with a separate check for missing names, dates or credits."
  },
  {
    name: "Systematic Debugging",
    topic: "Code",
    source: "https://github.com/obra/superpowers/tree/main/skills/systematic-debugging",
    tag: "TRACE // ROOT",
    note: "Reproduce a bug and locate its cause before editing code.",
    when: "A local app starts, then the browser says connection refused. Share the startup log and exact command.",
    prompt: "Uvicorn prints “application startup complete” and then “operation not permitted” on port 3000. Trace the failure and list the smallest checks before editing the app.",
    result: "A distinction between loading the app and opening a network port, plus one check for each."
  },
  {
    name: "React Best Practices",
    topic: "Code",
    source: "https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices",
    tag: "RENDER // 16MS",
    note: "Find slow data requests and unnecessary React updates.",
    when: "A React page feels slow when filtering. Point to the list component and describe a repeatable slowdown.",
    prompt: "Review my React wallpaper grid. Find what rerenders when I type a search. Recommend one fix and a way to measure its effect.",
    result: "One suspected cause, the relevant component and a before-and-after check using the React profiler."
  },
  {
    name: "Remotion Best Practices",
    topic: "Motion",
    source: "https://github.com/remotion-dev/skills/tree/main/skills/remotion-best-practices",
    tag: "30FPS // 0–179",
    note: "Time titles, cuts and captions in videos built with React.",
    when: "You have a Remotion project and want a short portfolio reel. Supply the images, duration and frame rate.",
    prompt: "Plan a six-second silent Remotion reel at 30 fps using my three posters. Hold each for two seconds. Show the frame ranges and title timing.",
    result: "Frames 0–59, 60–119 and 120–179, with a title cue for each poster."
  },
  {
    name: "Writing Plans",
    topic: "Workflow",
    source: "https://github.com/obra/superpowers/tree/main/skills/writing-plans",
    tag: "SPEC // TASKS",
    note: "Break a feature into small coding tasks with checks you can repeat.",
    when: "You have a clear feature in mind but need a starting point. Open the project and describe what counts as done.",
    prompt: "Plan an offline bookmark feature for my e-reader. Split it into small tasks, name the files to touch and give each task one test. Leave the code alone.",
    result: "Save a page number, reopen the book, then verify the reader returns to that page."
  },
  {
    name: "Doc Co-Authoring",
    topic: "Writing",
    source: "https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring",
    tag: "BRIEF // RUBRIC",
    note: "Draft a proposal with a clear audience and test where readers get lost.",
    when: "Your team has a project brief and a grading rubric. Attach both and identify the reader.",
    prompt: "Help me draft a one-page software proposal for our professor. Use my rubric to identify missing decisions. Start with the problem and scope.",
    result: "An outline tied to the rubric and a concrete reader question such as “Can students use this without Wi-Fi?”"
  },
  {
    name: "Impeccable",
    topic: "Design",
    source: "https://github.com/pbakaus/impeccable",
    tag: "AUDIT // CRAFT",
    note: "Design rules and review commands that keep UI output off generic AI defaults.",
    when: "A landing page feels generic. Share a screenshot.",
    prompt: "Critique my landing page. Pick the biggest hierarchy issue and explain a single change I can try first.",
    result: "A marked problem area, why it distracts and a specific layout change."
  },
  {
    name: "Antialgorithm",
    topic: "Design",
    source: "https://github.com/mankidev/antialgorithm",
    tag: "NO CLICHÉ",
    note: "Calls out the safe first idea and steers creative choices away from it.",
    when: "Your mockups all have the same structure.",
    prompt: "Pitch three portfolio homepages inspired by a train ticket, a contact sheet and a gig poster. Name the cliché each avoids.",
    result: "Three compositions with different navigation, image scale and reading order."
  },
  {
    name: "Taste Skill",
    topic: "Design",
    source: "https://github.com/Leonxlnx/taste-skill",
    tag: "GRID // SCALE",
    note: "Frontend art-direction rules and real-browser checks for sharper pages.",
    when: "You want stronger visual direction before coding.",
    prompt: "Redesign my project index as a compact exhibition catalogue. Describe the type scale, grid and mobile behavior.",
    result: "An editorial grid with large work titles, aligned dates and a single-column mobile layout."
  },
  {
    name: "Caveman",
    topic: "Writing",
    source: "https://github.com/JuliusBrussee/caveman",
    tag: "TERSE // -70%",
    note: "Cuts filler out of agent replies so fewer tokens get burned.",
    when: "You need a short handoff after a coding session.",
    prompt: "Summarize this diff in three bullets. Give me the fix, the test result and any remaining risk.",
    result: "A concise handoff that distinguishes passed tests from pending checks."
  },
  {
    name: "Ponytail",
    topic: "Code",
    source: "https://github.com/DietrichGebert/ponytail",
    tag: "MIN // DIFF",
    note: "Pushes for the smallest code change that actually solves the job.",
    when: "A small bug has attracted a long rewrite.",
    prompt: "Fix the duplicate click handler with the smallest safe change. Show the affected lines and one regression check.",
    result: "A focused patch and a test that one click now triggers one action."
  },
  {
    name: "Frontend Design",
    topic: "Design",
    source: "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
    tag: "TAILORED UI",
    note: "Pushes interface builds away from safe AI templates toward tailored layout and type.",
    when: "You have a brief and want a usable first screen.",
    prompt: "Build a dark reading list with an oversized book title and a compact chapter index. Use the existing stack.",
    result: "A working screen with a clear reading order and keyboard controls."
  },
  {
    name: "Skill Creator",
    topic: "Workflow",
    source: "https://github.com/anthropics/skills/tree/main/skills/skill-creator",
    tag: "SKILL.MD",
    note: "Guides writing, structuring, and testing your own reusable agent skills.",
    when: "You repeat the same request every week.",
    prompt: "Turn my weekly lab report format into a reusable skill. Include a sample input and a check for missing results.",
    result: "A SKILL.md file and example prompts to test when it activates."
  },
  {
    name: "Playwright",
    topic: "Code",
    source: "https://github.com/microsoft/playwright-cli",
    tag: "$ playwright",
    note: "Drives a real browser from the shell to inspect pages, click through flows, and test UI.",
    when: "A bug only happens in a browser. Give it the running address.",
    prompt: "Open my local gallery. Choose Phone, advance twice and check that Download points to the displayed image.",
    result: "A record of the clicks, the final image path and any mismatch."
  },
  {
    name: "UI/UX Pro Max",
    topic: "Design",
    source: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    tag: "SYSTEM // UI",
    note: "Searchable reference of UI styles, palettes, font pairings, and component rules.",
    when: "You need a consistent visual system across screens.",
    prompt: "Suggest two low-glare palettes and one type pairing for a dark e-reader. Explain how each treats long passages.",
    result: "Two palette choices with text, surface and accent roles."
  },
  {
    name: "Web Design Guidelines",
    topic: "Design",
    source: "https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines",
    tag: "A11Y // FOCUS",
    note: "Audits interface code against accessibility, focus, semantics, and UX rules.",
    when: "You are checking keyboard access before shipping.",
    prompt: "Review my dialog code for keyboard navigation. Trace Tab, Escape and where focus goes on close.",
    result: "A list of focus issues tied to specific controls and repeatable checks."
  },
  {
    name: "Theme Factory",
    topic: "Design",
    source: "https://github.com/anthropics/skills/tree/main/skills/theme-factory",
    tag: "INK // PAPER",
    note: "Pair colors and fonts for a landing page, slide deck, or document.",
    when: "A presentation and a website need to look related.",
    prompt: "Make a print-inspired theme for my portfolio and pitch slides using warm paper, black ink and a red accent.",
    result: "Color values, text styles and an example title treatment."
  },
  {
    name: "Canvas Design",
    topic: "Design",
    source: "https://github.com/anthropics/skills/tree/main/skills/canvas-design",
    tag: "POSTER // PRINT",
    note: "Compose posters and print artwork for PNG or PDF export.",
    when: "You need a print composition from a short brief.",
    prompt: "Compose a portrait poster for a midnight campus film screening. Use one geometric shape, a date and a venue.",
    result: "A poster export with clear title, date and venue hierarchy."
  },
  {
    name: "Algorithmic Art",
    topic: "Design",
    source: "https://github.com/anthropics/skills/tree/main/skills/algorithmic-art",
    tag: "SEED // P5.JS",
    note: "Build interactive patterns and flow fields with adjustable seeds in p5.js.",
    when: "You want a wallpaper with controllable variations.",
    prompt: "Build a seeded p5.js line field with controls for spacing and curvature. Keep a quiet area for the phone clock.",
    result: "A repeatable wallpaper sketch with two adjustable controls."
  },
  {
    name: "Web Artifacts Builder",
    topic: "Code",
    source: "https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder",
    tag: "ONE // HTML",
    note: "Bundle a React interface with multiple components into one HTML artifact.",
    when: "You need a demo a teammate can open offline.",
    prompt: "Bundle my React study timer into one HTML file. Check it with the network disabled.",
    result: "One shareable demo and a list of any missing assets."
  },
  {
    name: "Webapp Testing",
    topic: "Code",
    source: "https://github.com/anthropics/skills/tree/main/skills/webapp-testing",
    tag: "E2E // ASSERT",
    note: "Test a local app with Playwright and capture screenshots and console logs.",
    when: "A release needs a repeatable browser test.",
    prompt: "Write a Playwright test for search, no results and clearing the query. Capture a screenshot on failure.",
    result: "A test that checks both the empty state and restored list."
  },
  {
    name: "Matt Pocock Skills",
    topic: "Workflow",
    source: "https://github.com/mattpocock/skills",
    tag: "PRD // TDD",
    note: "Spec-first planning, TDD, and codebase cleanup skills straight from Matt Pocock’s workflow.",
    when: "A feature feels fuzzy or a repo has grown messy before you start coding.",
    prompt: "Interview me one question at a time to tighten this feature spec, then split the work into small TDD tasks with clear file boundaries.",
    result: "A short list of locked decisions followed by test-first tasks scoped to the files that actually need edits."
  },
  {
    name: "Andrej Karpathy Skills",
    topic: "Code",
    source: "https://github.com/multica-ai/andrej-karpathy-skills",
    tag: "SLIM // DIFF",
    note: "Stops agents from over-engineering, guessing silently, or rewriting unrelated code.",
    when: "You want strict discipline on a coding pass without bloated abstractions.",
    prompt: "State your assumptions first, propose the smallest fix for the search filter bug, and touch only the lines needed to pass the test.",
    result: "Explicit assumptions up front, a minimal patch, and a concrete check proving the fix works."
  },
  {
    name: "gstack",
    topic: "Workflow",
    source: "https://github.com/garrytan/gstack",
    tag: "QA // SHIP",
    note: "Structured code review, real-browser QA, destructive-command guard, and verified PR handoffs.",
    when: "You are ready to review and ship a branch and want real checks before pushing.",
    prompt: "Review my current branch diff for regressions, verify the main flows in a headless browser, and list any blockers before I push.",
    result: "A concise review report with reproduced edge cases, pass/fail browser checks, and a clear ship call."
  },
  {
    name: "Addy Osmani Agent Skills",
    topic: "Code",
    source: "https://github.com/addyosmani/agent-skills",
    tag: "PERF // CWV",
    note: "Production web engineering, Core Web Vitals, accessibility, and frontend performance checks.",
    when: "A site loads sluggishly, shifts layout on paint, or needs a real performance pass.",
    prompt: "Audit my gallery landing page for LCP, CLS, and image weight. Rank the top three bottlenecks and show the smallest fix for each.",
    result: "Three prioritized fixes tied to actual DOM elements, asset sizes, and a way to verify each gain."
  },
  {
    name: "Hyperframes",
    topic: "Motion",
    source: "https://github.com/heygen-com/hyperframes",
    tag: "CUT // VIDEO",
    note: "Open-source AI video editor for cutting footage and building launch promos from prompts.",
    when: "You have screen captures or clips and want a paced demo or launch edit.",
    prompt: "Assemble a 12-second product teaser from my three desktop captures. Open on the hero interaction, cut cleanly, and keep captions short.",
    result: "An editable timeline with timed cuts, zoom cues, and exportable frames."
  },
  {
    name: "Archify",
    topic: "Design",
    source: "https://github.com/tt-a1i/archify",
    tag: "MAP // 10X",
    note: "Turns an idea, plan, or codebase into an interactive diagram or clean one-page explainer.",
    when: "You need to map how routes, state, or modules fit together before building or presenting.",
    prompt: "Map the request flow from PIN unlock through FastAPI session checks to the Vault folder view. Keep it to one readable diagram.",
    result: "A single clear architecture diagram highlighting auth boundaries, endpoints, and static assets."
  },
  {
    name: "Diagram Design",
    topic: "Design",
    source: "https://github.com/cathrynlavery/diagram-design",
    tag: "PRINT // SVG",
    note: "Editorial diagram design with sharp typography instead of cramped default flowcharts.",
    when: "A Mermaid box-and-arrow chart looks messy and you want clean publication-grade graphics.",
    prompt: "Turn this three-stage build pipeline into a restrained monochrome SVG diagram with clear spacing, aligned labels, and one accent color.",
    result: "A crisp, balanced SVG diagram with readable hierarchy at both slide and README widths."
  },
  {
    name: "Understand Anything",
    topic: "Study",
    source: "https://github.com/KnowifyLab/Understand-Anything",
    tag: "GRAPH // CODE",
    note: "Turns an unfamiliar repository into an interactive knowledge graph that explains how parts connect.",
    when: "You clone a new open-source repo or lab project and want the real mental model fast.",
    prompt: "Build a dependency map of this repository starting from server.py. Explain the five files that matter most and what breaks if each changes.",
    result: "An interactive graph and a plain walkthrough of entry points, data flow, and shared state."
  },
  {
    name: "Vercel Agent Browser",
    topic: "Code",
    source: "https://github.com/vercel-labs/agent-browser",
    tag: "CLI // DOM",
    note: "Headless browser CLI built for AI agents with fast DOM refs, clicks, and screenshots.",
    when: "An agent needs to inspect a live local page, test clicks, or capture layouts from the shell.",
    prompt: "Open http://127.0.0.1:3000/stash, switch to Skills, open the first preview modal, and confirm zero console errors and zero overflow.",
    result: "A clean CLI trace of DOM snapshots, click actions, and verified screenshot output."
  },
  {
    name: "Trail of Bits Skills",
    topic: "Code",
    source: "https://github.com/trailofbits/skills",
    tag: "SEC // AUDIT",
    note: "Security research and vulnerability-auditing skills from Trail of Bits.",
    when: "You want a real security pass on auth, uploads, file paths, or headers before deploying.",
    prompt: "Audit server.py for path traversal, session cookie weaknesses, upload validation gaps, and rate-limit bypasses. Rank findings by severity.",
    result: "A ranked list of concrete vulnerabilities with file/line references and minimal patches."
  },
  {
    name: "ziankyle-architect",
    topic: "Workflow",
    source: "",
    tag: "17 // SUITE",
    note: "Picks which skills to run and orders the build from start to ship.",
    when: "You are starting a build with several moving parts.",
    prompt: "Plan a weekend build for an offline reader. Order the design, implementation and testing work.",
    result: "A short sequence with a working milestone for each stage."
  },
  {
    name: "ziankyle-context",
    topic: "Workflow",
    source: "",
    tag: "DOMAIN // FIT",
    note: "Locks down what kind of product you’re making before design starts.",
    when: "You only have a rough product idea.",
    prompt: "Help me define a focus launcher. Ask who uses it, what gets opened first and which distractions to remove.",
    result: "A one-paragraph brief with a primary user and action."
  },
  {
    name: "ziankyle-modes",
    topic: "Writing",
    source: "",
    tag: "TONE // MODE",
    note: "Adjusts formality for personal, school, or client work.",
    when: "One project needs two different introductions.",
    prompt: "Introduce my kiosk project to a professor and then to a portfolio visitor. Keep the facts identical.",
    result: "A formal project summary and a shorter public introduction."
  },
  {
    name: "ziankyle-design",
    topic: "Design",
    source: "",
    tag: "SWISS // VOID",
    note: "Sets the palette, space, and quiet restraint without copying old layouts.",
    when: "Your page lacks a clear focal point.",
    prompt: "Restyle my wallpaper gallery around one large image, a small index and a single accent color.",
    result: "A layout specification with spacing and color choices."
  },
  {
    name: "ziankyle-typography",
    topic: "Design",
    source: "",
    tag: "TYPE // SCALE",
    note: "Matches font pairing, scale, and tracking to the subject.",
    when: "Your poster title and credits compete.",
    prompt: "Choose a condensed headline and a readable caption face for a transit poster. Show sizes for phone and desktop.",
    result: "Two font roles, a scale and letter spacing for each."
  },
  {
    name: "ziankyle-humanizer",
    topic: "Writing",
    source: "",
    tag: "60/40 // VOICE",
    note: "Rewrites UI copy and READMEs in a plain, direct voice with no fluff.",
    when: "An error message sounds robotic.",
    prompt: "Rewrite “An unexpected error has occurred” for a failed wallpaper download. Tell the reader what to try next.",
    result: "“Download failed. Check your connection and try again.”"
  },
  {
    name: "ziankyle-icons",
    topic: "Design",
    source: "",
    tag: "24PX // GRID",
    note: "Picks one matching SVG icon set, or draws a clean fallback mark.",
    when: "Your controls use a mix of outline styles.",
    prompt: "Draw matching SVG icons for search, lock and download on a 24 px grid. Use one stroke weight.",
    result: "Three matching SVGs with consistent optical size."
  },
  {
    name: "ziankyle-generative-image",
    topic: "Design",
    source: "",
    tag: "FRAME // ART",
    note: "Directs photos, art, and mockups so they match the site’s ground and tone.",
    when: "Your art needs space for a title.",
    prompt: "Write an image brief for a rainy train platform with the subject on the right and dark space for text on the left.",
    result: "A composition brief covering light, framing and crop."
  },
  {
    name: "ziankyle-tactile",
    topic: "Design",
    source: "",
    tag: "44PX // FEEL",
    note: "Tunes hover, press, drag, and touch targets so controls feel immediate.",
    when: "A button feels unresponsive on touch.",
    prompt: "Review my download button on mouse and touch. Specify pressed, busy and disabled states.",
    result: "Immediate press feedback and a clear state while waiting."
  },
  {
    name: "ziankyle-micro-interactions",
    topic: "Motion",
    source: "",
    tag: "DAMP // 180MS",
    note: "Keeps state shifts, underlines, and confirmations quick and damped.",
    when: "A copy action needs a quiet confirmation.",
    prompt: "Design a short Copied state for a button. Prevent the label from shifting the row and include reduced motion.",
    result: "A fixed-width label swap that works without animation."
  },
  {
    name: "ziankyle-fluid-performance",
    topic: "Code",
    source: "",
    tag: "0 CLS // FAST",
    note: "Cuts layout shifts, heavy bundles, and sluggish transitions.",
    when: "Images jump as a page loads.",
    prompt: "Inspect my gallery for layout shifts. Find which image needs reserved space and explain how to verify the fix.",
    result: "The affected element, a sizing fix and a reload check."
  },
  {
    name: "ziankyle-polish",
    topic: "Design",
    source: "",
    tag: "390 ↔ 1440",
    note: "Checks the live desktop and phone renders and tightens what drifted.",
    when: "Desktop looks finished but mobile feels off.",
    prompt: "Compare my 390 px and 1440 px screenshots. Flag misaligned controls and clipped labels.",
    result: "A prioritized list of visible issues by screen size."
  },
  {
    name: "ziankyle-ship",
    topic: "Workflow",
    source: "",
    tag: "PUSH // CLEAN",
    note: "Writes the README, wires favicon and meta tags, and runs final checks.",
    when: "You are preparing a portfolio repository.",
    prompt: "Check the setup instructions, favicon, page title and build command. Report blockers before publishing.",
    result: "A short release checklist with evidence for each check."
  },
  {
    name: "ziankyle-video",
    topic: "Motion",
    source: "",
    tag: "CUT // FRAME",
    note: "Guides visual lookframes, pacing, and frame-by-frame review for video.",
    when: "You have clips but need a sequence.",
    prompt: "Plan a ten-second silent app demo. Show the opening frame, main action and ending hold.",
    result: "A timed shot list with one clear action per shot."
  },
  {
    name: "ziankyle-sfx",
    topic: "Motion",
    source: "",
    tag: "48KHZ // CC0",
    note: "Layers real CC0 recordings and Foley instead of thin synth blips.",
    when: "You want feedback for a saved file.",
    prompt: "Use the provided CC0 recordings to pair a paper slide with a soft click. Keep the sound under half a second.",
    result: "A brief cue with source credits and playback guidance."
  },
  {
    name: "ziankyle-grill",
    topic: "Workflow",
    source: "",
    tag: "ASK // LOCK",
    note: "Asks short, sharp questions until ambiguous decisions are settled.",
    when: "A feature request has too many unknowns.",
    prompt: "Ask one question at a time to scope a study timer. Start with what happens when a session ends.",
    result: "A sequence of decisions that becomes a testable brief."
  },
  {
    name: "ziankyle-the-journey",
    topic: "Design",
    source: "",
    tag: "03:00 // AM",
    note: "Standalone late-night aesthetic inspired by GTA IV’s ambient radio mood.",
    when: "You want a late-night reading atmosphere.",
    prompt: "Art-direct a quiet midnight reading screen. Use streetlight amber, deep charcoal and small radio-style timestamps.",
    result: "A mood study with a legible reading area and restrained accents."
  }
]

const skillTopics = ['Design', 'Code', 'Motion', 'Study', 'Writing', 'Workflow']

function skillSourceLabel(skill) {
  if (!skill.source) return 'Private · Coming soon'
  return skill.source.startsWith('https://') ? 'GitHub' : 'Aftertaste · SKILL.md'
}

function skillSetupGuide(skill) {
  if (!skill.source) {
    return {
      before: 'Preview only. You can try the prompt in a chat now. The private skill file is unavailable here.'
    }
  }
  if (skill.source.startsWith('https://')) {
    return {
      before: 'Open GitHub and read the repository’s setup instructions for your editor. Once enabled, name the skill in chat and paste the prompt with your own material.'
    }
  }
  return {
    before: 'In your Antigravity project, save the download as ',
    code: '.agents/skills/' + skill.source + '/SKILL.md',
    after: '. Start a new chat, ask for ' + skill.name + ' and paste your prompt. You can also attach the file directly to a chat.'
  }
}

function skillRow(skill, onPreview) {
  const {name, source, topic, note} = skill
  const github = source.startsWith('https://')
  const row = document.createElement('article')
  row.className = 'skill-row'

  const trigger = element('button', name)
  trigger.className = 'skill-trigger'
  trigger.setAttribute('aria-label', 'Preview ' + name)
  trigger.onclick = onPreview

  const heading = element('h3', '')
  heading.append(trigger)

  const intro = element('div', '')
  intro.append(
    heading,
    element('p', note),
    element('small', topic + ' · ' + skillSourceLabel(skill) + ' · Click to preview')
  )
  row.append(intro)

  if (source) {
    const link = element('a', github ? 'GitHub ↗' : 'Download')
    link.setAttribute('aria-label', github ? 'Open ' + name + ' on GitHub' : 'Download ' + name + ' skill')
    if (github) {
      link.href = source
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
    } else {
      link.href = '/stash/skills/' + source + '/SKILL.md'
      link.download = 'SKILL.md'
    }
    row.append(link)
  }
  return row
}

function renderSkills(list, term, topic, inSuite) {
  const grouped = !term && !topic && !inSuite
  const privateCount = skills.filter(s => !s.source).length
  if (grouped) {
    const folder = element('button', '')
    folder.className = 'skill-folder'
    const about = element('div', '')
    about.append(
      element('h3', 'Zian Kyle Design'),
      element('p', 'Personal design, typography, copy, motion, and shipping workflow.'),
      element('small', privateCount + ' previews · Private')
    )
    const open = element('span', 'Open →')
    open.className = 'skill-open'
    folder.append(about, open)
    folder.onclick = () => browse('Skills', '', true)
    list.append(folder)
  }
  const visible = []
  for (const skill of skills) {
    if ((inSuite && skill.source) || (grouped && !skill.source)) continue
    if (topic && skill.topic !== topic) continue
    const tags = !skill.source ? 'private coming soon zian kyle' : skill.source.startsWith('https:') ? 'github open source' : 'aftertaste download skill.md'
    if ([...Object.values(skill), tags, 'skills'].join(' ').toLowerCase().includes(term)) {
      visible.push(skill)
    }
  }
  visible.forEach((skill, index) => {
    list.append(skillRow(skill, () => {
      if (typeof openSkillPreview === 'function') openSkillPreview(visible, index)
    }))
  })
}
